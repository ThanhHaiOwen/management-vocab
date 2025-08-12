import fs from 'fs';
import path from 'path';

export interface VocabularyList {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  word_count: number;
  study_count: number;
  last_studied_date: string | null;
  next_review_date: string | null;
  created_at: string;
  updated_at: string;
}

// Thuật toán học ngắt quãng - tính ngày ôn tiếp theo
export function calculateNextReviewDate(studyCount: number, lastStudiedDate: string): string {
  const lastDate = new Date(lastStudiedDate);
  let daysToAdd: number;
  
  // Bảng lịch ngắt quãng
  switch (studyCount) {
    case 1:
      daysToAdd = 1; // Lần 1: +1 ngày
      break;
    case 2:
      daysToAdd = 3; // Lần 2: +3 ngày
      break;
    case 3:
      daysToAdd = 7; // Lần 3: +7 ngày
      break;
    case 4:
      daysToAdd = 14; // Lần 4: +14 ngày
      break;
    case 5:
      daysToAdd = 30; // Lần 5: +30 ngày
      break;
    case 6:
      daysToAdd = 60; // Lần 6: +60 ngày
      break;
    default:
      daysToAdd = 120; // Lần 7+: +120 ngày
      break;
  }
  
  const nextDate = new Date(lastDate);
  nextDate.setDate(nextDate.getDate() + daysToAdd);
  
  return nextDate.toISOString().split('T')[0]; // Trả về format YYYY-MM-DD
}

class FileStorageDB {
  private readonly DATA_DIR = path.join(process.cwd(), 'data');
  private readonly LISTS_FILE = path.join(this.DATA_DIR, 'vocabulary_lists.json');

  constructor() {
    this.ensureDataDir();
  }

  private ensureDataDir(): void {
    if (!fs.existsSync(this.DATA_DIR)) {
      fs.mkdirSync(this.DATA_DIR, { recursive: true });
    }
  }

  private getLists(): VocabularyList[] {
    try {
      if (!fs.existsSync(this.LISTS_FILE)) {
        return [];
      }
      const data = fs.readFileSync(this.LISTS_FILE, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      console.error('Error reading lists file:', error);
      return [];
    }
  }

  private saveLists(lists: VocabularyList[]): void {
    try {
      fs.writeFileSync(this.LISTS_FILE, JSON.stringify(lists, null, 2));
    } catch (error) {
      console.error('Error saving lists file:', error);
    }
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  getAllLists(userId?: string): VocabularyList[] {
    const lists = this.getLists();
    if (!userId) return lists;
    return lists.filter(list => list.user_id === userId);
  }

  getListById(id: string, userId?: string): VocabularyList | null {
    const lists = this.getLists();
    const list = lists.find(list => list.id === id);
    if (!list) return null;
    if (userId && list.user_id !== userId) return null;
    return list;
  }

  addList(name: string, description: string | null, wordCount: number, userId: string): VocabularyList {
    console.log('📝 fileStorage.addList called:', { name, description, wordCount, userId });
    const lists = this.getLists();
    console.log('📚 Current lists count:', lists.length);
    
    const now = new Date().toISOString();

    const newList: VocabularyList = {
      id: this.generateId(),
      user_id: userId,
      name,
      description,
      word_count: wordCount,
      study_count: 0,
      last_studied_date: null,
      next_review_date: null,
      created_at: now,
      updated_at: now,
    };

    lists.push(newList);
    this.saveLists(lists);
    console.log('✅ List added to file, new total:', lists.length);
    return newList;
  }

  updateList(id: string, updates: Partial<VocabularyList>, userId?: string): VocabularyList | null {
    const lists = this.getLists();
    const index = lists.findIndex(list => list.id === id);

    if (index === -1) return null;
    if (userId && lists[index].user_id !== userId) return null;

    const updatedList = {
      ...lists[index],
      ...updates,
      updated_at: new Date().toISOString(),
    };

    lists[index] = updatedList;
    this.saveLists(lists);
    return updatedList;
  }

  deleteList(id: string, userId?: string): boolean {
    const lists = this.getLists();
    const index = lists.findIndex(list => list.id === id);

    if (index === -1) return false;
    if (userId && lists[index].user_id !== userId) return false;

    lists.splice(index, 1);
    this.saveLists(lists);
    return true;
  }

  markAsStudied(id: string, userId?: string): VocabularyList | null {
    const list = this.getListById(id, userId);
    if (!list) return null;

    const now = new Date().toISOString();
    const studyCount = list.study_count + 1;
    const nextReviewDate = calculateNextReviewDate(studyCount, now);

    return this.updateList(id, {
      study_count: studyCount,
      last_studied_date: now,
      next_review_date: nextReviewDate,
    }, userId);
  }

  updateStudiedDate(id: string, studiedDate: string, userId?: string): VocabularyList | null {
    const list = this.getListById(id, userId);
    if (!list) return null;

    const nextReviewDate = calculateNextReviewDate(list.study_count, studiedDate);

    return this.updateList(id, {
      last_studied_date: studiedDate,
      next_review_date: nextReviewDate,
    }, userId);
  }

  getTodayLists(userId: string): VocabularyList[] {
    const today = new Date().toISOString().split('T')[0];
    const userLists = this.getAllLists(userId);
    
    return userLists.filter(list => {
      if (!list.next_review_date) return true; // Chưa học lần nào
      return list.next_review_date <= today; // Đến ngày ôn
    });
  }

  // Initialize with sample data if empty for a specific user
  initializeSampleData(userId: string): void {
    const userLists = this.getAllLists(userId);
    console.log('🔍 fileStorage.initializeSampleData - userId:', userId, 'existing lists:', userLists.length);
    
    if (userLists.length === 0) {
      console.log('📝 Creating sample data for new user:', userId);
      const sampleLists = [
        {
          name: 'Unit 1 - Family',
          description: 'Từ vựng về gia đình và người thân',
          word_count: 25,
        },
        {
          name: 'Unit 2 - Food & Drinks',
          description: 'Các loại thức ăn và đồ uống hàng ngày',
          word_count: 30,
        },
        {
          name: 'Business English Basics',
          description: 'Thuật ngữ kinh doanh cơ bản cho công việc',
          word_count: 40,
        },
      ];

      sampleLists.forEach(sample => {
        const newList = this.addList(sample.name, sample.description, sample.word_count, userId);
        console.log('✅ Created sample list:', newList);
      });
    } else {
      console.log('✅ User already has lists, skipping sample data');
    }
  }
}

export const fileDB = new FileStorageDB();

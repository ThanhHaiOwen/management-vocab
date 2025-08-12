// Local storage database for no-auth mode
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

class LocalStorageDB {
  private readonly STORAGE_KEY = 'vocabulary_lists';

  private getLists(): VocabularyList[] {
    if (typeof window === 'undefined') return [];
    
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  private saveLists(lists: VocabularyList[]): void {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(lists));
    } catch (error) {
      console.error('Failed to save to localStorage:', error);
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
    console.log('📝 addList called:', { name, description, wordCount, userId });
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
    console.log('✅ List added, new total:', lists.length);
    return newList;
  }

  updateList(id: string, updates: Partial<VocabularyList>, userId?: string): VocabularyList | null {
    const lists = this.getLists();
    const index = lists.findIndex(list => list.id === id);

    if (index === -1) return null;
    if (userId && lists[index].user_id !== userId) return null;

    lists[index] = {
      ...lists[index],
      ...updates,
      updated_at: new Date().toISOString(),
    };

    this.saveLists(lists);
    return lists[index];
  }

  deleteList(id: string, userId?: string): boolean {
    const lists = this.getLists();
    const listToDelete = lists.find(list => list.id === id);

    if (!listToDelete) return false;
    if (userId && listToDelete.user_id !== userId) return false;

    const filteredLists = lists.filter(list => list.id !== id);
    this.saveLists(filteredLists);
    return true;
  }

  markAsStudied(id: string, studiedDate?: string, userId?: string): VocabularyList | null {
    const lists = this.getLists();
    const index = lists.findIndex(list => list.id === id);

    if (index === -1) return null;
    if (userId && lists[index].user_id !== userId) return null;

    const currentDate = studiedDate || new Date().toISOString().split('T')[0];
    const newStudyCount = lists[index].study_count + 1;
    const nextReviewDate = calculateNextReviewDate(newStudyCount, currentDate);

    lists[index] = {
      ...lists[index],
      study_count: newStudyCount,
      last_studied_date: currentDate,
      next_review_date: nextReviewDate,
      updated_at: new Date().toISOString(),
    };

    this.saveLists(lists);
    return lists[index];
  }

  updateLastStudiedDate(id: string, studiedDate: string, userId?: string): VocabularyList | null {
    const lists = this.getLists();
    const index = lists.findIndex(list => list.id === id);

    if (index === -1) return null;
    if (userId && lists[index].user_id !== userId) return null;

    const nextReviewDate = calculateNextReviewDate(lists[index].study_count, studiedDate);

    lists[index] = {
      ...lists[index],
      last_studied_date: studiedDate,
      next_review_date: nextReviewDate,
      updated_at: new Date().toISOString(),
    };

    this.saveLists(lists);
    return lists[index];
  }

  getTodayLists(userId?: string): VocabularyList[] {
    const lists = this.getLists();
    const today = new Date().toISOString().split('T')[0];

    const userLists = userId ? lists.filter(list => list.user_id === userId) : lists;

    return userLists.filter(list => {
      // List mới (chưa học lần nào)
      if (!list.next_review_date) return true;

      // List đến hạn ôn tập
      return list.next_review_date <= today;
    }).sort((a, b) => {
      // Sắp xếp: list mới trước, sau đó theo ngày ôn tập
      if (!a.next_review_date && !b.next_review_date) {
        return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
      }
      if (!a.next_review_date) return -1;
      if (!b.next_review_date) return 1;
      return a.next_review_date.localeCompare(b.next_review_date);
    });
  }

  // Initialize with sample data if empty for a specific user
  initializeSampleData(userId: string): void {
    const userLists = this.getAllLists(userId);
    console.log('🔍 initializeSampleData - userId:', userId, 'existing lists:', userLists.length);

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

export const localDB = new LocalStorageDB();

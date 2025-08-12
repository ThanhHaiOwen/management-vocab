import { NextRequest, NextResponse } from 'next/server';
import { fileDB } from '@/lib/fileStorage';
import { requireAuth } from '@/lib/apiAuth';

// GET - Lấy tất cả lists của user hiện tại
export async function GET(request: NextRequest) {
  try {
    const userId = requireAuth(request);
    console.log('🔍 GET /api/lists - userId:', userId);

    // Initialize sample data if empty for this user
    fileDB.initializeSampleData(userId);

    const lists = fileDB.getAllLists(userId);
    console.log('📚 Retrieved lists for user:', userId, 'count:', lists.length);
    return NextResponse.json(lists);
  } catch (error: any) {
    console.error('Error fetching lists:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch lists' },
      { status: error.message === 'Unauthorized' ? 401 : 500 }
    );
  }
}

// POST - Thêm list mới
export async function POST(request: NextRequest) {
  try {
    const userId = requireAuth(request);
    console.log('🔍 POST /api/lists - userId:', userId);

    const body = await request.json();
    const { name, description, wordCount } = body;
    console.log('📝 Creating list:', { name, description, wordCount });

    if (!name || !wordCount) {
      return NextResponse.json(
        { error: 'Name and word count are required' },
        { status: 400 }
      );
    }

    if (typeof wordCount !== 'number' || wordCount <= 0) {
      return NextResponse.json(
        { error: 'Word count must be a positive number' },
        { status: 400 }
      );
    }

    const newList = fileDB.addList(
      name.trim(),
      description?.trim() || null,
      wordCount,
      userId
    );

    console.log('✅ Created list:', newList);
    return NextResponse.json(newList, { status: 201 });
  } catch (error: any) {
    console.error('Error creating list:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create list' },
      { status: error.message === 'Unauthorized' ? 401 : 500 }
    );
  }
}

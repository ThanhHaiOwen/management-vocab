import { NextRequest, NextResponse } from 'next/server';
import { fileDB } from '@/lib/fileStorage';
import { requireAuth } from '@/lib/apiAuth';

// GET - Lấy lists cần học hôm nay của user hiện tại
export async function GET(request: NextRequest) {
  try {
    const userId = requireAuth(request);

    // Initialize sample data if empty for this user
    fileDB.initializeSampleData(userId);

    const todayLists = fileDB.getTodayLists(userId);
    return NextResponse.json(todayLists);
  } catch (error: any) {
    console.error('Error fetching today lists:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch today lists' },
      { status: error.message === 'Unauthorized' ? 401 : 500 }
    );
  }
}

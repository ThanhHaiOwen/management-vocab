import { NextRequest, NextResponse } from 'next/server';
import { fileDB } from '@/lib/fileStorage';
import { requireAuth } from '@/lib/apiAuth';

// POST - Đánh dấu đã học (chỉ list của user hiện tại)
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const userId = requireAuth(request);
    const body = await request.json();
    const { studiedDate } = body;
    const currentDate = studiedDate || new Date().toISOString().split('T')[0];

    const updatedList = fileDB.markAsStudied(params.id, userId);

    if (!updatedList) {
      return NextResponse.json(
        { error: 'List not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(updatedList);
  } catch (error: any) {
    console.error('Error marking list as studied:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to mark list as studied' },
      { status: error.message === 'Unauthorized' ? 401 : 500 }
    );
  }
}

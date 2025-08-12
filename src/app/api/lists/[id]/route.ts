import { NextRequest, NextResponse } from 'next/server';
import { fileDB } from '@/lib/fileStorage';
import { requireAuth } from '@/lib/apiAuth';

// GET - Lấy list theo ID (chỉ của user hiện tại)
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const userId = requireAuth(request);
    const list = fileDB.getListById(params.id, userId);

    if (!list) {
      return NextResponse.json(
        { error: 'List not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(list);
  } catch (error: any) {
    console.error('Error fetching list:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch list' },
      { status: error.message === 'Unauthorized' ? 401 : 500 }
    );
  }
}

// PUT - Cập nhật list (chỉ của user hiện tại)
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const userId = requireAuth(request);
    const body = await request.json();
    const { name, description, wordCount } = body;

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

    const updatedList = fileDB.updateList(params.id, {
      name: name.trim(),
      description: description?.trim() || null,
      word_count: wordCount,
    }, userId);

    if (!updatedList) {
      return NextResponse.json(
        { error: 'List not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(updatedList);
  } catch (error: any) {
    console.error('Error updating list:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to update list' },
      { status: error.message === 'Unauthorized' ? 401 : 500 }
    );
  }
}

// DELETE - Xóa list (chỉ của user hiện tại)
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const userId = requireAuth(request);
    const success = fileDB.deleteList(params.id, userId);

    if (!success) {
      return NextResponse.json(
        { error: 'List not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: 'List deleted successfully' });
  } catch (error: any) {
    console.error('Error deleting list:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to delete list' },
      { status: error.message === 'Unauthorized' ? 401 : 500 }
    );
  }
}

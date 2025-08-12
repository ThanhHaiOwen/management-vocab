import { NextRequest, NextResponse } from 'next/server';
import { fileDB } from '@/lib/fileStorage';
import { requireAuth } from '@/lib/apiAuth';

// PUT - Cập nhật ngày học thủ công (chỉ list của user hiện tại)
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const userId = requireAuth(request);
    const body = await request.json();
    const { studiedDate } = body;

    if (!studiedDate) {
      return NextResponse.json(
        { error: 'Studied date is required' },
        { status: 400 }
      );
    }

    // Validate date format
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(studiedDate)) {
      return NextResponse.json(
        { error: 'Invalid date format. Use YYYY-MM-DD' },
        { status: 400 }
      );
    }

    const updatedList = fileDB.updateStudiedDate(params.id, studiedDate, userId);

    if (!updatedList) {
      return NextResponse.json(
        { error: 'List not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(updatedList);
  } catch (error: any) {
    console.error('Error updating studied date:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to update studied date' },
      { status: error.message === 'Unauthorized' ? 401 : 500 }
    );
  }
}

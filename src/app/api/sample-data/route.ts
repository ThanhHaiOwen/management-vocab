import { NextRequest, NextResponse } from 'next/server';
import { fileDB } from '@/lib/fileStorage';
import { requireAuth } from '@/lib/apiAuth';

// POST - Create sample data for current user
export async function POST(request: NextRequest) {
  try {
    const userId = requireAuth(request);
    console.log('✨ Creating sample data for user:', userId);

    // Check if user already has data
    const existingLists = fileDB.getAllLists(userId);
    if (existingLists.length > 0) {
      return NextResponse.json({
        message: 'User already has data',
        existing: existingLists.length,
        created: 0
      });
    }

    // Create sample data
    fileDB.initializeSampleData(userId);
    
    // Get the created lists
    const newLists = fileDB.getAllLists(userId);
    
    console.log('✅ Sample data created:', newLists.length, 'lists');
    return NextResponse.json({
      message: 'Sample data created successfully',
      created: newLists.length,
      lists: newLists
    });
  } catch (error: any) {
    console.error('Error creating sample data:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create sample data' },
      { status: error.message === 'Unauthorized' ? 401 : 500 }
    );
  }
}

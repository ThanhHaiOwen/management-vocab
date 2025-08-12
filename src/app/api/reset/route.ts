import { NextRequest, NextResponse } from 'next/server';
import { fileDB } from '@/lib/fileStorage';
import { requireAuth } from '@/lib/apiAuth';
import fs from 'fs';
import path from 'path';

// DELETE - Reset all data for current user (for testing)
export async function DELETE(request: NextRequest) {
  try {
    const userId = requireAuth(request);
    console.log('🗑️ RESET requested by user:', userId);

    // Get all lists
    const allLists = fileDB.getAllLists();
    console.log('📚 Total lists before reset:', allLists.length);

    // Filter out current user's lists
    const otherUsersLists = allLists.filter(list => list.user_id !== userId);
    console.log('📚 Other users lists:', otherUsersLists.length);

    // Save only other users' lists
    const dataDir = path.join(process.cwd(), 'data');
    const listsFile = path.join(dataDir, 'vocabulary_lists.json');
    
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    
    fs.writeFileSync(listsFile, JSON.stringify(otherUsersLists, null, 2));
    
    console.log('✅ Reset completed for user:', userId);
    return NextResponse.json({ 
      message: 'Data reset successfully',
      removedLists: allLists.length - otherUsersLists.length
    });
  } catch (error: any) {
    console.error('Error resetting data:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to reset data' },
      { status: error.message === 'Unauthorized' ? 401 : 500 }
    );
  }
}

// POST - Reset ALL data (for complete reset)
export async function POST(request: NextRequest) {
  try {
    console.log('🗑️ COMPLETE RESET requested');

    // Delete the entire database file
    const dataDir = path.join(process.cwd(), 'data');
    const listsFile = path.join(dataDir, 'vocabulary_lists.json');
    
    if (fs.existsSync(listsFile)) {
      fs.unlinkSync(listsFile);
      console.log('✅ Database file deleted');
    }
    
    return NextResponse.json({ 
      message: 'Complete database reset successfully'
    });
  } catch (error: any) {
    console.error('Error resetting database:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to reset database' },
      { status: 500 }
    );
  }
}

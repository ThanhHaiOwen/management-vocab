'use client';

import { useState } from 'react';

export default function TestPage() {
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const testAPI = async (endpoint: string) => {
    try {
      setLoading(true);
      setResult(null);
      
      console.log('🧪 Testing API:', endpoint);
      const response = await fetch(endpoint, {
        credentials: 'include'
      });
      
      console.log('📡 Response status:', response.status);
      const data = await response.json();
      console.log('📊 Response data:', data);
      
      setResult({
        status: response.status,
        data: data
      });
    } catch (error) {
      console.error('❌ Error:', error);
      setResult({
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    } finally {
      setLoading(false);
    }
  };

  const createSampleData = async () => {
    try {
      setLoading(true);
      setResult(null);
      
      console.log('✨ Creating sample data...');
      const response = await fetch('/api/sample-data', {
        method: 'POST',
        credentials: 'include'
      });
      
      console.log('📡 Response status:', response.status);
      const data = await response.json();
      console.log('📊 Response data:', data);
      
      setResult({
        status: response.status,
        data: data
      });
    } catch (error) {
      console.error('❌ Error:', error);
      setResult({
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">🧪 API Test Page</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <button
          onClick={() => testAPI('/api/lists')}
          disabled={loading}
          className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white px-4 py-2 rounded"
        >
          Test /api/lists
        </button>
        
        <button
          onClick={() => testAPI('/api/lists/today')}
          disabled={loading}
          className="bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white px-4 py-2 rounded"
        >
          Test /api/lists/today
        </button>
        
        <button
          onClick={createSampleData}
          disabled={loading}
          className="bg-purple-500 hover:bg-purple-600 disabled:bg-gray-400 text-white px-4 py-2 rounded"
        >
          Create Sample Data
        </button>
        
        <button
          onClick={() => testAPI('/api/reset')}
          disabled={loading}
          className="bg-red-500 hover:bg-red-600 disabled:bg-gray-400 text-white px-4 py-2 rounded"
        >
          Test Reset API
        </button>
      </div>

      {loading && (
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded mb-4">
          ⏳ Loading...
        </div>
      )}

      {result && (
        <div className="bg-gray-100 border border-gray-300 rounded p-4">
          <h3 className="font-bold mb-2">📊 API Response:</h3>
          <pre className="text-sm overflow-auto">
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}

      <div className="mt-6 bg-blue-50 border border-blue-200 rounded p-4">
        <h3 className="font-bold mb-2">📝 Instructions:</h3>
        <ol className="list-decimal list-inside space-y-1 text-sm">
          <li>Open browser console (F12) to see detailed logs</li>
          <li>Test /api/lists to see current lists</li>
          <li>Create Sample Data if lists are empty</li>
          <li>Test /api/lists/today to see today's lists</li>
          <li>Check server logs for debug info</li>
        </ol>
      </div>

      <div className="mt-4 bg-green-50 border border-green-200 rounded p-4">
        <h3 className="font-bold mb-2">✅ Expected Results:</h3>
        <ul className="list-disc list-inside space-y-1 text-sm">
          <li><strong>/api/lists:</strong> Should return array of lists (empty or with data)</li>
          <li><strong>Create Sample Data:</strong> Should create 3 sample lists</li>
          <li><strong>/api/lists/today:</strong> Should return lists for today</li>
          <li><strong>Server logs:</strong> Should show debug info and sample data creation</li>
        </ul>
      </div>
    </div>
  );
}

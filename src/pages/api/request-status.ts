import { NextApiRequest, NextApiResponse } from 'next';
import { getServerRequestStatus } from '@/utils/requestTracker';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const serverStatus = getServerRequestStatus();
    console.log('Request status - count:', serverStatus.count, 'remaining:', serverStatus.remaining, 'date:', serverStatus.date);
    
    res.status(200).json({
      count: serverStatus.count,
      remaining: serverStatus.remaining,
      date: serverStatus.date,
      isResetToday: false
    });
  } catch (error) {
    console.error('Error getting server request status:', error);
    res.status(500).json({ error: 'Failed to get request status' });
  }
}

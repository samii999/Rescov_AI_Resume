import { NextApiRequest, NextApiResponse } from 'next';
import { setServerRequestCount, getServerRequestStatus } from '@/utils/requestTracker';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { actualUsed } = req.body;
    
    console.log('Sync request received with actualUsed:', actualUsed);

    if (typeof actualUsed !== 'number' || actualUsed < 0 || actualUsed > 20) {
      return res.status(400).json({ error: 'Invalid actualUsed value. Must be between 0 and 20.' });
    }

    // Get current status before sync
    const beforeStatus = getServerRequestStatus();
    console.log('Before sync - count:', beforeStatus.count, 'remaining:', beforeStatus.remaining);

    // Directly set the server request count
    setServerRequestCount(actualUsed);
    
    const updatedStatus = getServerRequestStatus();
    console.log('After sync - count:', updatedStatus.count, 'remaining:', updatedStatus.remaining);
    
    res.status(200).json({ 
      message: 'Request count synced with actual Gemini usage',
      actualUsed,
      serverCount: updatedStatus.count,
      remaining: updatedStatus.remaining
    });
  } catch (error) {
    console.error('Error syncing request count:', error);
    res.status(500).json({ error: 'Failed to sync request count' });
  }
}

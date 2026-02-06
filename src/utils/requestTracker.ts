// Request tracking for Gemini API (20 tokens per 24 hours)
const DAILY_LIMIT = 20;
const STORAGE_KEY = 'gemini_requests';
const DATE_KEY = 'gemini_request_timestamp';

interface RequestData {
  count: number;
  timestamp: number; // Unix timestamp for 24-hour tracking
}

export const trackGeminiRequest = (): { success: boolean; remaining: number } => {
  const now = new Date();
  const currentTimestamp = now.getTime();
  
  // Get stored data
  const storedData = localStorage.getItem(STORAGE_KEY);
  const storedTimestamp = localStorage.getItem(DATE_KEY);
  
  let requestData: RequestData = {
    count: 0,
    timestamp: currentTimestamp
  };
  
  // Load existing data if it's within 24 hours
  if (storedData && storedTimestamp) {
    try {
      const stored = JSON.parse(storedData);
      const storedTime = parseInt(storedTimestamp);
      
      // Check if it's within 24 hours (86400000 ms = 24 hours)
      if (currentTimestamp - storedTime < 86400000) {
        requestData = stored;
      }
    } catch (error) {
      console.error('Error parsing stored request data:', error);
    }
  }
  
  // Check if we've exceeded the limit
  if (requestData.count >= DAILY_LIMIT) {
    return {
      success: false,
      remaining: 0
    };
  }
  
  // Increment count
  requestData.count++;
  
  // Save updated data
  localStorage.setItem(STORAGE_KEY, JSON.stringify(requestData));
  localStorage.setItem(DATE_KEY, currentTimestamp.toString());
  
  return {
    success: true,
    remaining: DAILY_LIMIT - requestData.count
  };
};

export const getRequestStatus = (): { count: number; remaining: number; date: string; isResetToday: boolean } => {
  const now = new Date();
  const currentTimestamp = now.getTime();
  
  const storedData = localStorage.getItem(STORAGE_KEY);
  const storedTimestamp = localStorage.getItem(DATE_KEY);
  
  let requestData: RequestData = {
    count: 0,
    timestamp: currentTimestamp
  };
  
  if (storedData && storedTimestamp) {
    try {
      const stored = JSON.parse(storedData);
      const storedTime = parseInt(storedTimestamp);
      
      // Check if it's within 24 hours
      if (currentTimestamp - storedTime < 86400000) {
        requestData = stored;
      }
    } catch (error) {
      console.error('Error parsing stored request data:', error);
    }
  }
  
  const isResetToday = !storedTimestamp || (currentTimestamp - parseInt(storedTimestamp) >= 86400000);
  
  return {
    count: requestData.count,
    remaining: DAILY_LIMIT - requestData.count,
    date: new Date(requestData.timestamp).toISOString().split('T')[0],
    isResetToday
  };
};

export const resetRequestCount = (): void => {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(DATE_KEY);
};

// For server-side tracking (in-memory, will reset on server restart)
let serverRequestCount = 0;
let serverRequestTimestamp = Date.now(); // Use timestamp instead of date

export const trackServerGeminiRequest = (): { success: boolean; remaining: number } => {
  const currentTimestamp = Date.now();
  
  // Reset if it's been more than 24 hours
  if (currentTimestamp - serverRequestTimestamp >= 86400000) {
    console.log(`24-hour reset: ${serverRequestCount} requests, resetting count`);
    serverRequestCount = 0;
    serverRequestTimestamp = currentTimestamp;
  }
  
  console.log(`Current token count: ${serverRequestCount}, limit: ${DAILY_LIMIT}`);
  
  if (serverRequestCount >= DAILY_LIMIT) {
    console.log('Token limit reached');
    return {
      success: false,
      remaining: 0
    };
  }
  
  serverRequestCount++;
  console.log(`Token approved. New count: ${serverRequestCount}, remaining: ${DAILY_LIMIT - serverRequestCount}`);
  
  return {
    success: true,
    remaining: DAILY_LIMIT - serverRequestCount
  };
};

export const getServerRequestStatus = (): { count: number; remaining: number; date: string } => {
  const currentTimestamp = Date.now();
  
  // Reset if it's been more than 24 hours
  if (currentTimestamp - serverRequestTimestamp >= 86400000) {
    serverRequestCount = 0;
    serverRequestTimestamp = currentTimestamp;
  }
  
  return {
    count: serverRequestCount,
    remaining: DAILY_LIMIT - serverRequestCount,
    date: new Date(serverRequestTimestamp).toISOString().split('T')[0]
  };
};

export const setServerRequestCount = (count: number): void => {
  const currentTimestamp = Date.now();
  
  // Reset if it's been more than 24 hours
  if (currentTimestamp - serverRequestTimestamp >= 86400000) {
    serverRequestCount = 0;
    serverRequestTimestamp = currentTimestamp;
  }
  
  // Set the count to the specified value (capped at daily limit)
  serverRequestCount = Math.min(count, DAILY_LIMIT);
};

// Model Spy Script - Run this to check available Gemini models
// Usage: node check-models.js

// Set your API key here or use environment variable
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
  console.error('Please set GEMINI_API_KEY environment variable');
  console.log('Example: export GEMINI_API_KEY=your_api_key_here');
  process.exit(1);
}

async function checkActiveModels() {
  try {
    // Import the GoogleGenerativeAI
    const { GoogleGenerativeAI } = await import('@google/generative-ai');
    
    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    const result = await genAI.listModels();
    
    console.log("🔍 Your Active Gemini Models:");
    console.log("=" .repeat(50));
    
    result.models.forEach((m) => {
      console.log(`📱 ${m.name}`);
      console.log(`   Supports: ${m.supportedMethods.join(', ')}`);
      console.log("");
    });
    
    console.log(`\n✅ Found ${result.models.length} models available to your API key`);
    
  } catch (error) {
    console.error('❌ Error checking models:', error.message);
    if (error.message.includes('403')) {
      console.log('💡 This might be an API key issue or permissions problem');
    }
  }
}

console.log("🚀 Starting Gemini Model Spy...");
checkActiveModels();

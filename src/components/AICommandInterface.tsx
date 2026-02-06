import React, { useState, useEffect } from 'react';
import { executeAICommand } from '../services/aiCrudService';

interface AICommandInterfaceProps {
  currentData: any;
  templateType: string;
  onDataUpdate: (newData: any) => void;
  onError: (error: string) => void;
}

const AICommandInterface: React.FC<AICommandInterfaceProps> = ({
  currentData,
  templateType,
  onDataUpdate,
  onError
}) => {
  const [command, setCommand] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [history, setHistory] = useState<Array<{command: string, result: string, timestamp: Date}>>([]);

  // Log when currentData changes
  useEffect(() => {
    console.log('AI Command Interface - currentData updated:', currentData);
  }, [currentData]);

  const handleExecuteCommand = async () => {
    if (!command.trim()) {
      onError('Please enter a command');
      return;
    }

    console.log('Executing command:', command); // Debug log
    console.log('Current data:', currentData); // Debug log
    console.log('Template type:', templateType); // Debug log

    setIsProcessing(true);
    onError('');

    try {
      const result = await executeAICommand(command, currentData, templateType);
      
      console.log('AI Result:', result); // Debug log
      
      if (result.success && result.updatedData) {
        onDataUpdate(result.updatedData);
        setHistory(prev => [
          { command, result: result.message, timestamp: new Date() },
          ...prev.slice(0, 4) // Keep only last 5 commands
        ]);
        setCommand('');
      } else {
        onError(result.message || 'Command failed');
      }
    } catch (error) {
      console.error('Command execution error:', error); // Debug log
      onError('Failed to execute command');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleExecuteCommand();
    }
  };

  const exampleCommands = [
    "Remove the skills section",
    "Add a languages section",
    "Make the summary more concise",
    "Update skills to include Python and React",
    "Remove education section",
    "Add a certifications section",
    "Make work experience descriptions more impactful",
    "Update my job title to Senior Developer"
  ];

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          🤖 AI Resume Editor
        </h3>
        <p className="text-sm text-gray-600">
          Tell the AI what changes you want to make to your resume
        </p>
      </div>

      {/* Debug Info */}
      <div className="mb-4 p-3 bg-gray-50 rounded border border-gray-200">
        <p className="text-xs font-medium text-gray-700 mb-1">Debug Info:</p>
        <p className="text-xs text-gray-600">Template: {templateType}</p>
        <p className="text-xs text-gray-600">Data Available: {currentData ? 'Yes' : 'No'}</p>
        <p className="text-xs text-gray-600">Languages: {currentData?.languages?.length || 0}</p>
        <p className="text-xs text-gray-600">Skills: {Array.isArray(currentData?.skills) ? currentData.skills.length : (currentData?.skills?.technical?.length || 0) + (currentData?.skills?.soft?.length || 0)}</p>
      </div>

      {/* Command Input */}
      <div className="mb-4">
        <textarea
          value={command}
          onChange={(e) => setCommand(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Enter your command here..."
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
          rows={3}
          disabled={isProcessing}
        />
      </div>

      {/* Execute Button */}
      <div className="mb-4 flex gap-2">
        <button
          onClick={handleExecuteCommand}
          disabled={isProcessing || !command.trim()}
          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {isProcessing ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </span>
          ) : (
            'Execute Command'
          )}
        </button>
        <button
          onClick={() => {
            console.log('Test: Adding languages manually');
            if (currentData) {
              const testData = {
                ...currentData,
                languages: [{ language: 'English', proficiency: 'Fluent' }]
              };
              onDataUpdate(testData);
            }
          }}
          className="bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
        >
          Test Add Lang
        </button>
      </div>

      {/* Example Commands */}
      <div className="mb-4">
        <p className="text-sm font-medium text-gray-700 mb-2">Example commands:</p>
        <div className="flex flex-wrap gap-2">
          {exampleCommands.map((example, index) => (
            <button
              key={index}
              onClick={() => setCommand(example)}
              className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-2 py-1 rounded-full transition-colors"
            >
              {example}
            </button>
          ))}
        </div>
      </div>

      {/* Command History */}
      {history.length > 0 && (
        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">Recent commands:</p>
          <div className="space-y-2">
            {history.map((item, index) => (
              <div key={index} className="text-xs bg-gray-50 p-2 rounded border border-gray-200">
                <div className="font-medium text-gray-900">"{item.command}"</div>
                <div className="text-green-600 mt-1">{item.result}</div>
                <div className="text-gray-400 mt-1">
                  {item.timestamp.toLocaleTimeString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AICommandInterface;

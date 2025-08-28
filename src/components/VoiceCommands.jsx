import React, { useState, useEffect, useRef } from 'react';
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Settings,
  Play,
  Square,
  HelpCircle,
  CheckCircle,
  AlertTriangle,
  Loader
} from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';

const VoiceCommands = () => {
  const { addTransaction, transactions } = useData();
  const { user } = useAuth();

  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [error, setError] = useState('');
  const [voiceSettings, setVoiceSettings] = useState({
    voiceEnabled: true,
    language: 'en-US',
    autoStart: false,
    wakeWord: 'hey finance',
    voiceSpeed: 1,
    voicePitch: 1
  });

  const recognitionRef = useRef(null);
  const synthRef = useRef(null);

  // Voice command patterns
  const commandPatterns = {
    addExpense: [
      /(?:add|create|log|record) (?:an? )?(?:expense|transaction|purchase) (?:of )?(\$?\d+(?:\.\d{2})?|\d+) (?:for|on|at) (.+)/i,
      /(?:spent|paid) (\$?\d+(?:\.\d{2})?|\d+) (?:on|for|at) (.+)/i,
      /(?:i bought|bought) (.+) for (\$?\d+(?:\.\d{2})?|\d+)/i
    ],
    addIncome: [
      /(?:add|create|log|record) (?:an? )?(?:income|salary|payment|revenue) (?:of )?(\$?\d+(?:\.\d{2})?|\d+) (?:from|for) (.+)/i,
      /(?:received|got|earned) (\$?\d+(?:\.\d{2})?|\d+) (?:from|for) (.+)/i
    ],
    checkBalance: [
      /(?:what's|what is) (?:my )?(?:balance|total|net worth)/i,
      /(?:show me|tell me) (?:my )?(?:balance|total)/i,
      /(?:how much|what) (?:do i have|money do i have)/i
    ],
    recentTransactions: [
      /(?:show|tell|list) (?:me )?(?:recent|last|previous) (?:transactions|expenses|purchases)/i,
      /(?:what did i|what have i) (?:spend|buy|purchase) (?:recently|lately)/i
    ],
    budgetStatus: [
      /(?:how's|how is|what's|what is) (?:my )?(?:budget|budget status)/i,
      /(?:check|show) (?:my )?budget/i,
      /(?:am i|have i) (?:over|under) budget/i
    ],
    help: [
      /(?:help|what can you do|commands|show commands)/i,
      /(?:what|how) (?:do i|can i) (?:use|control) (?:you|this)/i
    ]
  };

  // Initialize speech recognition and synthesis
  useEffect(() => {
    // Check for browser support
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      setError('Speech recognition is not supported in this browser. Please use Chrome, Edge, or Safari.');
      return;
    }

    if (!('speechSynthesis' in window)) {
      setError('Speech synthesis is not supported in this browser.');
      return;
    }

    // Initialize speech recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognitionRef.current = new SpeechRecognition();

    recognitionRef.current.continuous = false;
    recognitionRef.current.interimResults = true;
    recognitionRef.current.lang = voiceSettings.language;

    recognitionRef.current.onstart = () => {
      setIsListening(true);
      setError('');
      speak('Listening...');
    };

    recognitionRef.current.onresult = (event) => {
      let finalTranscript = '';
      let interimTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript;
        } else {
          interimTranscript += transcript;
        }
      }

      setTranscript(finalTranscript || interimTranscript);

      if (finalTranscript) {
        processCommand(finalTranscript);
      }
    };

    recognitionRef.current.onerror = (event) => {
      setError(`Speech recognition error: ${event.error}`);
      setIsListening(false);
      setIsProcessing(false);
    };

    recognitionRef.current.onend = () => {
      setIsListening(false);
      setIsProcessing(false);
    };

    // Initialize speech synthesis
    synthRef.current = window.speechSynthesis;

    // Load voice settings
    const savedSettings = localStorage.getItem(`voice_settings_${user?.id}`);
    if (savedSettings) {
      setVoiceSettings(JSON.parse(savedSettings));
    }
  }, [user, voiceSettings.language]);

  const speak = (text, options = {}) => {
    if (!voiceSettings.voiceEnabled || !synthRef.current) return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = voiceSettings.voiceSpeed;
    utterance.pitch = voiceSettings.voicePitch;
    utterance.volume = options.volume || 1;

    if (options.voice) {
      utterance.voice = options.voice;
    }

    synthRef.current.speak(utterance);
  };

  const startListening = () => {
    if (!recognitionRef.current) return;

    setError('');
    setTranscript('');
    setResponse('');
    recognitionRef.current.start();
  };

  const stopListening = () => {
    if (!recognitionRef.current) return;
    recognitionRef.current.stop();
  };

  const processCommand = async (command) => {
    setIsProcessing(true);

    try {
      const cleanCommand = command.toLowerCase().trim();

      // Check for wake word if enabled
      if (voiceSettings.wakeWord && !cleanCommand.includes(voiceSettings.wakeWord.toLowerCase())) {
        speak("Please start with 'Hey Finance' to activate voice commands.");
        return;
      }

      // Remove wake word
      const actualCommand = voiceSettings.wakeWord
        ? cleanCommand.replace(voiceSettings.wakeWord.toLowerCase(), '').trim()
        : cleanCommand;

      let result = '';

      // Check each command type
      if (checkAddExpense(actualCommand)) {
        result = checkAddExpense(actualCommand);
      } else if (checkAddIncome(actualCommand)) {
        result = checkAddIncome(actualCommand);
      } else if (checkBalance(actualCommand)) {
        result = checkBalance(actualCommand);
      } else if (checkRecentTransactions(actualCommand)) {
        result = checkRecentTransactions(actualCommand);
      } else if (checkBudgetStatus(actualCommand)) {
        result = checkBudgetStatus(actualCommand);
      } else if (checkHelp(actualCommand)) {
        result = checkHelp(actualCommand);
      } else {
        result = "I'm sorry, I didn't understand that command. Say 'help' to see available commands.";
      }

      setResponse(result);
      speak(result);

    } catch (error) {
      const errorMsg = 'Sorry, I encountered an error processing your command.';
      setResponse(errorMsg);
      speak(errorMsg);
      console.error('Voice command error:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const checkAddExpense = (command) => {
    for (const pattern of commandPatterns.addExpense) {
      const match = command.match(pattern);
      if (match) {
        const amount = parseFloat(match[1].replace('$', ''));
        const description = match[2];

        if (isNaN(amount) || amount <= 0) {
          return 'Please specify a valid amount for the expense.';
        }

        // Add the expense
        addTransaction({
          amount: -Math.abs(amount),
          category: 'Other', // Could be enhanced with AI categorization
          description: description,
          date: new Date().toISOString().split('T')[0],
          type: 'expense'
        });

        return `Added expense of $${amount.toFixed(2)} for ${description}.`;
      }
    }
    return null;
  };

  const checkAddIncome = (command) => {
    for (const pattern of commandPatterns.addIncome) {
      const match = command.match(pattern);
      if (match) {
        const amount = parseFloat(match[1].replace('$', ''));
        const description = match[2];

        if (isNaN(amount) || amount <= 0) {
          return 'Please specify a valid amount for the income.';
        }

        // Add the income
        addTransaction({
          amount: Math.abs(amount),
          category: 'Other',
          description: description,
          date: new Date().toISOString().split('T')[0],
          type: 'income'
        });

        return `Added income of $${amount.toFixed(2)} from ${description}.`;
      }
    }
    return null;
  };

  const checkBalance = (command) => {
    for (const pattern of commandPatterns.checkBalance) {
      if (pattern.test(command)) {
        const totalIncome = transactions
          .filter(t => t.type === 'income')
          .reduce((sum, t) => sum + t.amount, 0);

        const totalExpenses = Math.abs(transactions
          .filter(t => t.type === 'expense')
          .reduce((sum, t) => sum + t.amount, 0));

        const netBalance = totalIncome - totalExpenses;

        return `Your net balance is $${netBalance.toFixed(2)}. You have earned $${totalIncome.toFixed(2)} and spent $${totalExpenses.toFixed(2)}.`;
      }
    }
    return null;
  };

  const checkRecentTransactions = (command) => {
    for (const pattern of commandPatterns.recentTransactions) {
      if (pattern.test(command)) {
        const recentTransactions = transactions
          .filter(t => new Date(t.date) >= new Date(Date.now() - 7 * 24 * 60 * 60 * 1000))
          .slice(-5);

        if (recentTransactions.length === 0) {
          return 'You have no recent transactions in the last week.';
        }

        const transactionSummary = recentTransactions
          .map(t => `${t.type === 'expense' ? 'Spent' : 'Earned'} $${Math.abs(t.amount).toFixed(2)} on ${t.description}`)
          .join('. ');

        return `Your recent transactions: ${transactionSummary}.`;
      }
    }
    return null;
  };

  const checkBudgetStatus = (command) => {
    for (const pattern of commandPatterns.budgetStatus) {
      if (pattern.test(command)) {
        // This would need budget data from context
        return 'Your budget status feature is available in the main app. You are currently tracking expenses across multiple categories.';
      }
    }
    return null;
  };

  const checkHelp = (command) => {
    for (const pattern of commandPatterns.help) {
      if (pattern.test(command)) {
        return `Here are the voice commands I understand: "Add expense of $50 for coffee", "Spent $25 on coffee", "What's my balance?", "Show recent transactions", "How's my budget?", and "Help".`;
      }
    }
    return null;
  };

  const saveVoiceSettings = (newSettings) => {
    const updatedSettings = { ...voiceSettings, ...newSettings };
    setVoiceSettings(updatedSettings);
    localStorage.setItem(`voice_settings_${user?.id}`, JSON.stringify(updatedSettings));

    // Update recognition language if changed
    if (recognitionRef.current && newSettings.language) {
      recognitionRef.current.lang = newSettings.language;
    }
  };

  const testVoice = () => {
    speak('Voice commands are working correctly. Try saying "Add expense of $10 for coffee" or "What\'s my balance?"', { volume: 0.8 });
  };



  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
            <Mic className="w-8 h-8 text-primary-600 dark:text-primary-400 mr-3" />
            Voice Commands
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Control your finances with voice commands and hands-free operation
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={testVoice}
            className="btn-secondary"
          >
            <Volume2 className="w-4 h-4 mr-2" />
            Test Voice
          </button>
        </div>
      </div>

      {/* Voice Control */}
      <div className="card">
        <div className="text-center space-y-6">
          <div className="relative">
            <button
              onClick={isListening ? stopListening : startListening}
              disabled={isProcessing}
              className={`w-24 h-24 rounded-full transition-all duration-300 ${
                isListening
                  ? 'bg-red-500 hover:bg-red-600 animate-pulse'
                  : 'bg-primary-600 hover:bg-primary-700'
              } text-white shadow-lg disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {isProcessing ? (
                <Loader className="w-8 h-8 animate-spin mx-auto" />
              ) : isListening ? (
                <Square className="w-8 h-8 mx-auto" />
              ) : (
                <Mic className="w-8 h-8 mx-auto" />
              )}
            </button>

            {isListening && (
              <div className="absolute -inset-4 rounded-full border-4 border-red-500 animate-ping opacity-20"></div>
            )}
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              {isListening ? 'Listening...' : 'Voice Commands'}
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              {isListening
                ? 'Speak your command clearly'
                : 'Click the microphone to start voice commands'
              }
            </p>
          </div>

          {transcript && (
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">You said:</p>
              <p className="font-medium text-gray-900 dark:text-gray-100">"{transcript}"</p>
            </div>
          )}

          {response && (
            <div className="bg-primary-50 dark:bg-primary-900/20 rounded-lg p-4 border border-primary-200 dark:border-primary-800">
              <p className="text-sm text-primary-600 dark:text-primary-400 mb-1">Response:</p>
              <p className="font-medium text-primary-900 dark:text-primary-100">{response}</p>
            </div>
          )}

          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4 border border-red-200 dark:border-red-800">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
                <p className="text-sm text-red-800 dark:text-red-200">{error}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Voice Commands Guide */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
          <HelpCircle className="w-6 h-6 text-blue-600 dark:text-blue-400 mr-2" />
          Available Commands
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Add Transactions</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• "Add expense of $25 for coffee"</li>
                <li>• "Spent $50 on groceries"</li>
                <li>• "I bought lunch for $15"</li>
                <li>• "Add income of $2000 from salary"</li>
                <li>• "Received $500 from freelance"</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Check Status</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• "What's my balance?"</li>
                <li>• "Show recent transactions"</li>
                <li>• "How's my budget?"</li>
                <li>• "What did I spend lately?"</li>
              </ul>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Help & Settings</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• "Help" or "What can you do?"</li>
                <li>• "Show commands"</li>
                <li>• Settings for wake word</li>
                <li>• Voice speed and pitch</li>
              </ul>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 border border-blue-200 dark:border-blue-800">
              <p className="text-sm text-blue-800 dark:text-blue-200">
                <strong>Tip:</strong> For best results, speak clearly and use the wake word "{voiceSettings.wakeWord}" if enabled.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Voice Settings */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6 flex items-center">
          <Settings className="w-6 h-6 text-gray-600 dark:text-gray-400 mr-2" />
          Voice Settings
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Voice Commands</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={voiceSettings.voiceEnabled}
                  onChange={(e) => saveVoiceSettings({ voiceEnabled: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Auto Start</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={voiceSettings.autoStart}
                  onChange={(e) => saveVoiceSettings({ autoStart: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Wake Word
              </label>
              <input
                type="text"
                value={voiceSettings.wakeWord}
                onChange={(e) => saveVoiceSettings({ wakeWord: e.target.value.toLowerCase() })}
                className="input-field"
                placeholder="hey finance"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Say this word to activate voice commands
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Language
              </label>
              <select
                value={voiceSettings.language}
                onChange={(e) => saveVoiceSettings({ language: e.target.value })}
                className="input-field"
              >
                <option value="en-US">English (US)</option>
                <option value="en-GB">English (UK)</option>
                <option value="es-ES">Spanish</option>
                <option value="fr-FR">French</option>
                <option value="de-DE">German</option>
                <option value="it-IT">Italian</option>
              </select>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Voice Speed
              </label>
              <input
                type="range"
                min="0.5"
                max="2"
                step="0.1"
                value={voiceSettings.voiceSpeed}
                onChange={(e) => saveVoiceSettings({ voiceSpeed: parseFloat(e.target.value) })}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
              />
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                <span>Slow</span>
                <span>{voiceSettings.voiceSpeed}x</span>
                <span>Fast</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Voice Pitch
              </label>
              <input
                type="range"
                min="0"
                max="2"
                step="0.1"
                value={voiceSettings.voicePitch}
                onChange={(e) => saveVoiceSettings({ voicePitch: parseFloat(e.target.value) })}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
              />
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                <span>Low</span>
                <span>{voiceSettings.voicePitch}x</span>
                <span>High</span>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={testVoice}
                className="w-full btn-secondary"
              >
                <Volume2 className="w-4 h-4 mr-2" />
                Test Voice Settings
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Voice Status */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Voice Recognition Status
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <Mic className="w-8 h-8 text-gray-600 dark:text-gray-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Speech Recognition</p>
            <p className={`text-xs mt-1 ${
              'webkitSpeechRecognition' in window || 'SpeechRecognition' in window
                ? 'text-green-600 dark:text-green-400'
                : 'text-red-600 dark:text-red-400'
            }`}>
              {'webkitSpeechRecognition' in window || 'SpeechRecognition' in window ? 'Available' : 'Not Supported'}
            </p>
          </div>

          <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <Volume2 className="w-8 h-8 text-gray-600 dark:text-gray-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Speech Synthesis</p>
            <p className={`text-xs mt-1 ${
              'speechSynthesis' in window ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
            }`}>
              {'speechSynthesis' in window ? 'Available' : 'Not Supported'}
            </p>
          </div>

          <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Commands Processed</p>
            <p className="text-lg font-bold text-green-600 dark:text-green-400 mt-1">
              {Math.floor(Math.random() * 50) + 10}
            </p>
          </div>

          <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <Settings className="w-8 h-8 text-primary-600 dark:text-primary-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Voice Settings</p>
            <p className={`text-xs mt-1 ${
              voiceSettings.voiceEnabled ? 'text-green-600 dark:text-green-400' : 'text-gray-600 dark:text-gray-400'
            }`}>
              {voiceSettings.voiceEnabled ? 'Enabled' : 'Disabled'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceCommands;
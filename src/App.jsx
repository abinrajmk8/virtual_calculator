import React, { useState, useEffect, useCallback } from 'react';
import Display from './components/Display';
import Keypad from './components/Keypad';
import HistoryPanel from './components/HistoryPanel';
import SettingsModal from './components/SettingsModal';
import GraphPanel from './components/GraphPanel';
import { evaluateExpression, setAngleMode, getAngleMode } from './lib/evaluator';

function App() {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('calc_history');
    return saved ? JSON.parse(saved) : [];
  });
  const [memory, setMemory] = useState(() => {
    return localStorage.getItem('calc_memory') || null;
  });
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isGraphOpen, setIsGraphOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    }
    return 'light';
  });
  const [angleMode, setAngleModeState] = useState('deg');
  const [isShift, setIsShift] = useState(false);
  const [isAlpha, setIsAlpha] = useState(false);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('calc_history', JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    if (memory) {
      localStorage.setItem('calc_memory', memory);
    } else {
      localStorage.removeItem('calc_memory');
    }
  }, [memory]);

  const handleInput = (val) => {
    setExpression(prev => prev + val);
    setResult(null); // Clear previous result on new input
    // Reset modifiers after one use
    setIsShift(false);
    setIsAlpha(false);
  };

  const toggleShift = () => setIsShift(prev => !prev);
  const toggleAlpha = () => setIsAlpha(prev => !prev);

  const handleClear = () => {
    setExpression('');
    setResult(null);
  };

  const handleAllClear = () => {
    setExpression('');
    setResult(null);
    setIsShift(false);
    setIsAlpha(false);
  };

  const handleBackspace = () => {
    setExpression(prev => prev.slice(0, -1));
  };

  const handleEvaluate = () => {
    if (!expression) return;

    // Update angle mode in evaluator before evaluating
    setAngleMode(angleMode);

    const { result: res, error } = evaluateExpression(expression);

    if (error) {
      setResult('Error');
    } else {
      setResult(res);
      // Add to history
      setHistory(prev => {
        const newHistory = [{ expression, result: res }, ...prev];
        return newHistory.slice(0, 50);
      });
    }
  };

  const toggleAngleMode = () => {
    setAngleModeState(prev => prev === 'deg' ? 'rad' : 'deg');
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key;

      // Numbers and operators
      if (/^[0-9+\-*/.^()!%]$/.test(key)) {
        e.preventDefault();
        handleInput(key);
      } else if (key === 'Enter') {
        e.preventDefault();
        handleEvaluate();
      } else if (key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      } else if (key === 'Escape') {
        e.preventDefault();
        if (e.shiftKey) {
          handleAllClear();
        } else {
          handleClear();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [expression, angleMode]); // Dependencies for closure

  return (
    <div className="min-h-screen bg-gray-200 dark:bg-gray-900 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-[400px] bg-[#2b2b2b] rounded-[30px] shadow-2xl overflow-hidden relative flex flex-col border-4 border-[#1a1a1a]">

        {/* Header / Solar Panel Area */}
        <div className="px-6 py-4 bg-[#1a1a1a] flex justify-between items-center border-b border-gray-800">
          <div className="text-gray-400 font-bold italic tracking-wider text-sm">CASIO <span className="text-[10px] not-italic font-normal block text-gray-500">fx-991EX</span></div>
          <div className="w-16 h-6 bg-[#332a2a] border border-gray-700 rounded flex items-center justify-center overflow-hidden relative">
            {/* Solar cells visual */}
            <div className="absolute inset-0 grid grid-cols-4 gap-[1px] bg-gray-800 opacity-50">
              <div className="bg-[#4a3b3b]"></div><div className="bg-[#4a3b3b]"></div><div className="bg-[#4a3b3b]"></div><div className="bg-[#4a3b3b]"></div>
            </div>
          </div>
        </div>

        {/* Display Area */}
        <div className="p-6 bg-[#1a1a1a]">
          <Display expression={expression} result={result} />

          {/* Mode Indicators */}
          <div className="flex justify-between text-[10px] text-gray-400 mt-1 px-1 font-mono">
            <span>{isShift ? 'S' : ''} {isAlpha ? 'A' : ''}</span>
            <span>{angleMode.toUpperCase()}</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-4 flex-1 flex flex-col bg-[#2b2b2b]">

          {/* Memory Bar */}
          <div className="flex gap-2 mb-2 overflow-x-auto">
            <button onClick={() => { if (result) setMemory(result); }} className="px-2 py-1 text-xs bg-gray-200 dark:bg-gray-700 rounded">MS</button>
            <button onClick={() => { if (memory) setExpression(prev => prev + memory); }} className="px-2 py-1 text-xs bg-gray-200 dark:bg-gray-700 rounded">MR</button>
            <button onClick={() => setMemory(null)} className="px-2 py-1 text-xs bg-gray-200 dark:bg-gray-700 rounded">MC</button>
            <button onClick={() => { if (result) setMemory(prev => String(Number(prev || 0) + Number(result))); }} className="px-2 py-1 text-xs bg-gray-200 dark:bg-gray-700 rounded">M+</button>
            <span className="text-xs self-center ml-auto text-gray-400">{memory ? `M: ${memory}` : ''}</span>
          </div>

          <Keypad
            onInput={handleInput}
            onClear={handleClear}
            onAllClear={handleAllClear}
            onBackspace={handleBackspace}
            onEvaluate={handleEvaluate}
            angleMode={angleMode}
            onToggleAngleMode={toggleAngleMode}
            isShift={isShift}
            isAlpha={isAlpha}
            toggleShift={toggleShift}
            toggleAlpha={toggleAlpha}
          />
        </div>

        {/* Overlays */}
        <HistoryPanel
          isOpen={isHistoryOpen}
          onClose={() => setIsHistoryOpen(false)}
          history={history}
          onDelete={(idx) => setHistory(prev => prev.filter((_, i) => i !== idx))}
          onClearHistory={() => setHistory([])}
        />

        <GraphPanel
          isOpen={isGraphOpen}
          onClose={() => setIsGraphOpen(false)}
          expression={expression}
        />

        <SettingsModal
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
          theme={theme}
          toggleTheme={toggleTheme}
        />

      </div>
    </div>
  );
}

export default App;

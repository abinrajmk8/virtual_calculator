import React from 'react';

const SettingsModal = ({ isOpen, onClose, theme, toggleTheme }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl w-96 max-w-full m-4">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold dark:text-white">Settings</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">✕</button>
                </div>

                <div className="space-y-6">
                    <div className="flex justify-between items-center">
                        <span className="dark:text-gray-200">Theme</span>
                        <button
                            onClick={toggleTheme}
                            className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg text-sm font-medium dark:text-white"
                        >
                            {theme === 'dark' ? '🌙 Dark' : '☀️ Light'}
                        </button>
                    </div>

                    <div>
                        <h3 className="font-bold mb-2 dark:text-gray-200">Keyboard Shortcuts</h3>
                        <div className="text-sm space-y-1 text-gray-600 dark:text-gray-400">
                            <div className="flex justify-between"><span>Enter</span> <span>Evaluate</span></div>
                            <div className="flex justify-between"><span>Backspace</span> <span>Delete</span></div>
                            <div className="flex justify-between"><span>Esc</span> <span>Clear</span></div>
                            <div className="flex justify-between"><span>Shift + Esc</span> <span>All Clear</span></div>
                            <div className="flex justify-between"><span>m</span> <span>Memory Store</span></div>
                            <div className="flex justify-between"><span>r</span> <span>Memory Recall</span></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SettingsModal;

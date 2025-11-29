import React from 'react';

const HistoryPanel = ({ history, onDelete, onClearHistory, isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="absolute inset-0 bg-background/95 backdrop-blur-sm z-10 p-4 flex flex-col">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">History</h2>
                <button onClick={onClose} className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded">✕</button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2">
                {history.length === 0 ? (
                    <p className="text-gray-500 text-center mt-10">No history yet</p>
                ) : (
                    history.map((item, idx) => (
                        <div key={idx} className="p-2 border rounded hover:bg-gray-50 dark:hover:bg-gray-800 flex justify-between items-center group">
                            <div>
                                <div className="text-sm text-gray-500">{item.expression} =</div>
                                <div className="font-mono">{item.result}</div>
                            </div>
                            <button
                                onClick={() => onDelete(idx)}
                                className="opacity-0 group-hover:opacity-100 text-red-500 p-1"
                                aria-label="Delete item"
                            >
                                ✕
                            </button>
                        </div>
                    ))
                )}
            </div>

            {history.length > 0 && (
                <div className="mt-4 pt-4 border-t flex gap-2">
                    <button
                        onClick={onClearHistory}
                        className="flex-1 px-4 py-2 bg-red-100 text-red-600 rounded hover:bg-red-200"
                    >
                        Clear History
                    </button>
                    <button
                        onClick={() => {
                            const csv = history.map(h => `"${h.expression}","${h.result}"`).join('\n');
                            const blob = new Blob([csv], { type: 'text/csv' });
                            const url = URL.createObjectURL(blob);
                            const a = document.createElement('a');
                            a.href = url;
                            a.download = 'calculator_history.csv';
                            a.click();
                        }}
                        className="flex-1 px-4 py-2 bg-gray-100 text-gray-800 rounded hover:bg-gray-200"
                    >
                        Export CSV
                    </button>
                </div>
            )}
        </div>
    );
};

export default HistoryPanel;

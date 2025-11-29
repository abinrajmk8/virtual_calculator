import React from 'react';

const Display = ({ expression, result }) => {
    return (
        <div className="bg-[#c5dcd0] dark:bg-[#1e2923] p-4 rounded shadow-inner border-4 border-[#1a1a1a] min-h-[100px] flex flex-col justify-between relative overflow-hidden font-mono">
            {/* LCD Grid Effect Overlay */}
            <div className="absolute inset-0 pointer-events-none opacity-10 bg-[linear-gradient(rgba(18,18,18,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(18,18,18,0.1)_1px,transparent_1px)] bg-[size:2px_2px]"></div>

            {/* Expression Line */}
            <div className="text-[#1a1a1a] dark:text-[#e0e0e0] text-lg leading-none break-all z-10 min-h-[1.5em]">
                {expression}
                <span className="animate-pulse">_</span>
            </div>

            {/* Result Line */}
            <div className="text-[#1a1a1a] dark:text-white text-3xl font-bold text-right z-10 overflow-hidden whitespace-nowrap">
                {result !== null ? result : ''}
            </div>
        </div>
    );
};

export default Display;

import React from 'react';
import clsx from 'clsx';

const Keypad = ({ onInput, onClear, onAllClear, onBackspace, onEvaluate, angleMode, onToggleAngleMode, isShift, isAlpha, toggleShift, toggleAlpha }) => {

    // Button definition helper
    const btn = (label, shift, alpha, cmd, shiftCmd, alphaCmd, variant = 'func') => ({
        label, shift, alpha, cmd, shiftCmd, alphaCmd, variant
    });

    // Layout based on fx-991EX
    // Rows:
    // 1. Shift, Alpha, Up, Mode, On
    // 2. Left, Down, Right (Replay is tricky, we'll simplify to D-pad)
    // 3. Calc, Integ, x^-1, log, ln, x^2, x^box, hyp, sin, cos, tan, sto, eng, (, ), S<=>D, M+
    // Actually, let's map the standard 6x5 or similar grid.

    // Top Function Row
    const topRow = [
        btn('SHIFT', '', '', null, null, null, 'shift'),
        btn('ALPHA', '', '', null, null, null, 'alpha'),
        btn('MODE', 'SETUP', '', null, null, null, 'func-sm'),
        btn('ON', '', '', null, null, null, 'func-sm'),
    ];

    // Replay / Nav (Simplified as a row for now, or absolute positioned in CSS)
    // We will just put them in the grid for simplicity of implementation

    // Main Function Grid (4 cols x 4 rows usually)
    // Casio has small function keys.

    const funcKeys = [
        btn('CALC', 'SOLVE', '=', 'calc', 'solve', '=', 'func-sm'),
        btn('∫dx', 'd/dx', ':', 'integral', 'deriv', ':', 'func-sm'),
        btn('x⁻¹', 'x!', '', '^(-1)', '!', '', 'func-sm'),
        btn('log', '10^x', '', 'log10(', 'pow10(', '', 'func-sm'),
        btn('ln', 'e^x', '', 'ln(', 'exp(', '', 'func-sm'),
        btn('x²', '√', '', '^2', 'sqrt(', '', 'func-sm'),
        btn('x³', '³√', '', '^3', 'nthRoot(', '', 'func-sm'), // simplified
        btn('hyp', 'Abs', '', 'hyp', 'abs(', '', 'func-sm'),
        btn('sin', 'sin⁻¹', 'D', 'sin(', 'asin(', 'D', 'func-sm'),
        btn('cos', 'cos⁻¹', 'E', 'cos(', 'acos(', 'E', 'func-sm'),
        btn('tan', 'tan⁻¹', 'F', 'tan(', 'atan(', 'F', 'func-sm'),
        btn('STO', 'RCL', '', 'sto', 'rcl', '', 'func-sm'),
        btn('ENG', '←', '', 'eng', 'arrow_left', '', 'func-sm'),
        btn('(', '%', '', '(', '/100', '', 'func-sm'),
        btn(')', ',', 'X', ')', ',', 'X', 'func-sm'),
        btn('S⇔D', 'a b/c', 'Y', 'sd', 'fraction', 'Y', 'func-sm'),
        btn('M+', 'M-', 'M', 'm_plus', 'm_minus', 'M', 'func-sm'),
    ];

    // Numpad Grid
    const numpad = [
        btn('7', 'CONST', '', '7', 'const', '', 'num'),
        btn('8', 'CONV', '', '8', 'conv', '', 'num'),
        btn('9', 'RESET', '', '9', 'reset', '', 'num'),
        btn('DEL', 'INS', '', 'del', 'ins', '', 'del'),
        btn('AC', 'OFF', '', 'ac', 'off', '', 'ac'),

        btn('4', 'MATRIX', '', '4', 'matrix([', '', 'num'),
        btn('5', 'VECTOR', '', '5', '[', '', 'num'),
        btn('6', '', '', '6', '', '', 'num'),
        btn('×', 'nPr', 'Gd', '*', 'nPr(', '', 'op'),
        btn('÷', 'nCr', 'Th', '/', 'nCr(', '', 'op'),

        btn('1', 'STAT', '', '1', 'stat', '', 'num'),
        btn('2', 'CMPLX', '', '2', 'cmplx', '', 'num'),
        btn('3', 'BASE', '', '3', 'base', '', 'num'),
        btn('+', 'Pol', '', '+', 'Pol(', '', 'op'),
        btn('-', 'Rec', '', '-', 'Rec(', '', 'op'),

        btn('0', 'Rnd', '', '0', 'rnd', '', 'num'),
        btn('.', 'Ran#', 'RanInt', '.', 'ran', 'ranint', 'num'),
        btn('×10ˣ', 'π', 'e', '*10^', 'pi', 'e', 'num'),
        btn('Ans', 'DRG', 'PreAns', 'Ans', 'drg', 'preans', 'num'),
        btn('=', '≈', '', 'eval', 'approx', '', 'eval'),
    ];

    const handleBtnClick = (b) => {
        if (b.variant === 'shift') {
            toggleShift();
            return;
        }
        if (b.variant === 'alpha') {
            toggleAlpha();
            return;
        }

        let command = b.cmd;
        if (isShift && b.shiftCmd) command = b.shiftCmd;
        else if (isAlpha && b.alphaCmd) command = b.alphaCmd;

        if (!command) return;

        // Handle special actions
        if (command === 'ac') onAllClear();
        else if (command === 'del') onBackspace();
        else if (command === 'eval') onEvaluate();
        else if (command === 'off') { /* Turn off logic? Just clear */ onAllClear(); }
        else {
            onInput(command);
        }
    };

    return (
        <div className="flex flex-col gap-2 select-none">
            {/* Top Control Row */}
            <div className="grid grid-cols-6 gap-2 mb-2">
                <button onClick={toggleShift} className={clsx("col-span-1 rounded-full aspect-video text-xs font-bold shadow-sm border-b-2 active:border-b-0 active:translate-y-[2px] transition-all", isShift ? "bg-yellow-500 text-white border-yellow-700" : "bg-[#bfa15f] text-white border-[#8f7845]")}>SHIFT</button>
                <button onClick={toggleAlpha} className={clsx("col-span-1 rounded-full aspect-video text-xs font-bold shadow-sm border-b-2 active:border-b-0 active:translate-y-[2px] transition-all", isAlpha ? "bg-red-600 text-white border-red-800" : "bg-[#c94f53] text-white border-[#963b3e]")}>ALPHA</button>
                <div className="col-span-2 flex justify-center items-center">
                    {/* Replay Pad Placeholder - simplified */}
                    <div className="w-16 h-12 bg-gray-300 rounded-full relative shadow-inner">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 text-[10px]">▲</div>
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[10px]">▼</div>
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 text-[10px]">◀</div>
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 text-[10px]">▶</div>
                    </div>
                </div>
                <button className="col-span-1 bg-gray-700 text-white text-[10px] rounded shadow border-b-2 border-gray-900">MODE<br />SETUP</button>
                <button className="col-span-1 bg-gray-700 text-white text-[10px] rounded shadow border-b-2 border-gray-900">ON</button>
            </div>

            {/* Function Keys Grid */}
            <div className="grid grid-cols-6 gap-1 mb-2">
                {funcKeys.map((b, i) => (
                    <Key key={i} btn={b} onClick={() => handleBtnClick(b)} isShift={isShift} isAlpha={isAlpha} />
                ))}
            </div>

            {/* Numpad Grid */}
            <div className="grid grid-cols-5 gap-2">
                {numpad.map((b, i) => (
                    <Key key={i} btn={b} onClick={() => handleBtnClick(b)} isShift={isShift} isAlpha={isAlpha} />
                ))}
            </div>
        </div>
    );
};

const Key = ({ btn, onClick, isShift, isAlpha }) => {
    // Styles
    const baseClass = "relative flex items-center justify-center rounded shadow-sm border-b-2 active:border-b-0 active:translate-y-[2px] transition-all overflow-hidden";

    let colorClass = "bg-gray-800 text-white border-gray-950"; // Default black keys (EX style)
    if (btn.variant === 'num') colorClass = "bg-white text-black border-gray-300 font-bold text-lg"; // White num keys (ES Plus style) - wait, user wants EX 2nd edition? 
    // The image was ES Plus 2nd edition (Black body, white keys). 
    // Let's stick to the image style: White keys for numbers, Black for functions.

    if (btn.variant === 'del') colorClass = "bg-[#5c7cfa] text-white border-[#3b5bdb]"; // Blue DEL (EX style)
    if (btn.variant === 'ac') colorClass = "bg-[#fab005] text-white border-[#e67700]"; // Orange AC (EX style)
    if (btn.variant === 'func-sm') colorClass = "bg-[#212529] text-white border-black text-xs";

    return (
        <button onClick={onClick} className={clsx(baseClass, colorClass, "h-10 sm:h-12")}>
            {/* Shift Label */}
            {btn.shift && (
                <span className={clsx("absolute top-[1px] left-[2px] text-[8px] font-bold text-[#e6b301]", isShift && "text-yellow-300 scale-110")}>
                    {btn.shift}
                </span>
            )}
            {/* Alpha Label */}
            {btn.alpha && (
                <span className={clsx("absolute top-[1px] right-[2px] text-[8px] font-bold text-[#ff6b6b]", isAlpha && "text-red-400 scale-110")}>
                    {btn.alpha}
                </span>
            )}
            {/* Main Label */}
            <span className="z-10">{btn.label}</span>
        </button>
    );
};

export default Keypad;

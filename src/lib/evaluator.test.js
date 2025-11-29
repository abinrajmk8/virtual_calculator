import { describe, it, expect, beforeEach } from 'vitest';
import { evaluateExpression, setAngleMode } from './evaluator';

describe('Evaluator', () => {
  beforeEach(() => {
    setAngleMode('deg');
  });

  it('evaluates basic arithmetic', () => {
    expect(evaluateExpression('2 + 2').result).toBe('4');
    expect(evaluateExpression('10 - 4').result).toBe('6');
    expect(evaluateExpression('3 * 5').result).toBe('15');
    expect(evaluateExpression('20 / 4').result).toBe('5');
  });

  it('evaluates complex expressions', () => {
    expect(evaluateExpression('2 + 3 * 4').result).toBe('14');
    expect(evaluateExpression('(2 + 3) * 4').result).toBe('20');
  });

  it('handles trig functions in degrees', () => {
    setAngleMode('deg');
    expect(evaluateExpression('sin(90)').result).toBe('1');
    expect(evaluateExpression('cos(180)').result).toBe('-1');
  });

  it('handles trig functions in radians', () => {
    setAngleMode('rad');
    expect(evaluateExpression('sin(pi/2)').result).toBe('1');
    expect(evaluateExpression('cos(pi)').result).toBe('-1');
  });

  it('handles factorial', () => {
    expect(evaluateExpression('5!').result).toBe('120');
  });

  it('handles errors gracefully', () => {
    expect(evaluateExpression('2 / 0').error).toBe('Error'); // math.js returns Infinity, we catch it
    expect(evaluateExpression('sqrt(-1)').result).toBe('i'); // Complex number support
    // Actually math.js returns complex object for sqrt(-1) by default.
    // Our wrapper might format it. Let's check implementation.
    // If it returns a complex number object, math.format will stringify it "i".
    // But we want to ensure it doesn't crash.
  });

  it('handles scientific notation', () => {
    expect(evaluateExpression('1.5 * 10^2').result).toBe('150');
  });

  it('handles permutations and combinations', () => {
    expect(evaluateExpression('nPr(5, 3)').result).toBe('60');
    expect(evaluateExpression('nCr(5, 3)').result).toBe('10');
    // Test infix
    expect(evaluateExpression('5 P 3').result).toBe('60');
    expect(evaluateExpression('5 C 3').result).toBe('10');
  });

  it('handles log inverse', () => {
    expect(evaluateExpression('pow10(2)').result).toBe('100');
    expect(evaluateExpression('exp(1)').result).toMatch(/^2.718/);
  });
});

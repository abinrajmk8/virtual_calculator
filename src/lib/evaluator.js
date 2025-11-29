import { create, all, format } from 'mathjs';

let angleMode = 'deg'; // 'deg' or 'rad'

// Configure math.js
// We want to override trig functions to respect angleMode
const mathConfig = {
  epsilon: 1e-12,
  matrix: 'Matrix',
  number: 'number',
  precision: 64,
  predictable: false,
  randomSeed: null,
};

const mathInstance = create(all, mathConfig);

// Helper to convert degrees to radians if needed
const toRad = (angle) => {
  return angleMode === 'deg' ? (angle * Math.PI) / 180 : angle;
};

// Helper to convert radians to degrees if needed (for inverse trig results if we wanted to return deg, but standard is usually rad or we just handle input)
// Actually, standard calculators return degrees for asin/acos/atan if in degree mode.
const fromRad = (angle) => {
  return angleMode === 'deg' ? (angle * 180) / Math.PI : angle;
};

// Import functions to mathInstance
mathInstance.import(
  {
    // Override basic trig functions to accept degrees if mode is deg
    sin: function (x) {
      return Math.sin(toRad(x));
    },
    cos: function (x) {
      return Math.cos(toRad(x));
    },
    tan: function (x) {
      return Math.tan(toRad(x));
    },

    // Override inverse trig functions to return degrees if mode is deg
    asin: function (x) {
      return fromRad(Math.asin(x));
    },
    acos: function (x) {
      return fromRad(Math.acos(x));
    },
    atan: function (x) {
      return fromRad(Math.atan(x));
    },

    // Custom log10 and natural log
    log10: function (x) {
      return Math.log10(x);
    },
    ln: function (x) {
      return Math.log(x);
    },
    // 10^x (Antilog)
    pow10: function (x) {
      return Math.pow(10, x);
    },
    // e^x
    exp: function (x) {
      return Math.exp(x);
    },
    // nPr and nCr
    nPr: function (n, r) {
      return mathInstance.permutations(n, r);
    },
    nCr: function (n, r) {
      return mathInstance.combinations(n, r);
    },
    // Pol and Rec (simplified to return vector/complex for now)
    Pol: function (x, y) {
      return mathInstance.complex({ r: x, phi: toRad(y) });
    }, // Returns polar form
    Rec: function (r, theta) {
      return mathInstance.complex({ r: r, phi: toRad(theta) });
    }, // Returns rect form
  },
  { override: true }
);

export const setAngleMode = (mode) => {
  if (mode === 'deg' || mode === 'rad') {
    angleMode = mode;
  }
};

export const getAngleMode = () => angleMode;

export const sanitizeExpression = (expression) => {
  // Replace visual symbols with math.js compatible ones
  let sanitized = expression
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/π/g, 'pi')
    .replace(/e/g, 'e')
    .replace(/√\(/g, 'sqrt(') // if user types symbol
    .replace(/%/g, '/100') // simple percent handling, might need more complex logic for 50 + 10%
    .replace(/Ans/g, 'ans') // Assuming we might implement Ans later
    .replace(/P\(/g, 'nPr(') // Syntax P(n,r)
    .replace(/C\(/g, 'nCr('); // Syntax C(n,r)

  // Handle factorial !
  // math.js handles 5! correctly

  // Handle scientific notation 1x10^x
  // This is often entered as E or *10^

  // Handle infix nPr and nCr: "5 P 3" -> "nPr(5, 3)"
  // We look for Number P Number
  sanitized = sanitized.replace(
    /(\d+(?:\.\d+)?)\s*P\s*(\d+(?:\.\d+)?)/g,
    'nPr($1, $2)'
  );
  sanitized = sanitized.replace(
    /(\d+(?:\.\d+)?)\s*C\s*(\d+(?:\.\d+)?)/g,
    'nCr($1, $2)'
  );

  return sanitized;
};

export const evaluateExpression = (expression) => {
  try {
    if (!expression.trim()) return { result: '', error: null };

    const sanitized = sanitizeExpression(expression);
    const result = mathInstance.evaluate(sanitized);

    // Check for Infinity, NaN
    // math.js complex numbers or matrices need special formatting
    if (typeof result === 'object' && result !== null) {
      // Handle Matrix or Complex
      return { result: result.toString(), error: null };
    }

    if (!isFinite(result) || isNaN(result)) {
      return { result: null, error: 'Error' };
    }

    // Format result to avoid floating point issues (e.g. 0.1 + 0.2)
    const formatted = format(result, { precision: 14 });

    return { result: formatted, error: null };
  } catch (err) {
    return { result: null, error: 'Error' };
  }
};

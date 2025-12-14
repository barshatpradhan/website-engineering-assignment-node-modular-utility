import { createRequire } from 'module';
const require = createRequire(import.meta.url);

// CommonJS Modules
const mathUtils = require('./lib/mathUtils.cjs');
const capitalize = require('./lib/stringUtils.cjs');

// ES Modules
import logMessage from './src/logger.js';
import { toUpper as makeUpper, toLower } from './src/formatter.js';

// Using All Modules Together
const sum = mathUtils.add(10, 5);
const difference = mathUtils.subtract(10, 3);

const name = "barshat";
const capitalizedName = capitalize(name);

logMessage(`Sum: ${sum}`);
logMessage(`Difference: ${difference}`);
logMessage(`Capitalized Name: ${capitalizedName}`);
logMessage(`Uppercase Name: ${makeUpper(name)}`);
logMessage(`Lowercase Name: ${toLower(name)}`);

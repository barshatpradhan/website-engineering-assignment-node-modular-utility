# Node.js Modular Utility Library

This project demonstrates how to use both **CommonJS** and **ES2015 (ES Modules)** module systems inside a single Node.js application.

 # Node.js Module Systems

## Why Two Systems?
- **CommonJS (CJS)**: Node.js’s original module system using `require()` and `module.exports`.  
- **ES Modules (ESM)**: Official JavaScript standard using `import` and `export`.  
- Node.js supports both for **backward compatibility** (CJS) and **future alignment with the JS ecosystem** (ESM).

## When to Use
- **CommonJS**
  - Legacy projects
  - Libraries/packages still using CJS
  - Quick scripts without config

- **ES Modules**
  - New projects
  - Browser + Node compatibility
  - Modern features (tree-shaking, top-level `await`)
  - Frameworks & TypeScript

## Examples
**CommonJS**
```js
// math.js
module.exports.add = (a, b) => a + b;

// index.js
const math = require('./math');
console.log(math.add(2, 3));


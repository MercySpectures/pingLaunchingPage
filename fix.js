const fs = require('fs');
let code = fs.readFileSync('src/App.jsx', 'utf-8');
code = code.replace(/\\`/g, '`');
fs.writeFileSync('src/App.jsx', code);

const fs = require('node:fs');
const modules = ['bootstrap', 'prompts-api', 'lezer', 'cursor', 'settings', 'webp', 'svg', 'html', 'plugin'];
const code = modules.map(name => fs.readFileSync('src/' + name + '.js','utf8')).join('');
fs.writeFileSync('main.js',code);

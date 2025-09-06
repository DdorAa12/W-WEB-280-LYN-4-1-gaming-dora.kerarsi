// generateTilesets.js
const fs = require('fs');
const path = require('path');

const folder = path.join(__dirname, 'assets/map');
const files = fs.readdirSync(folder);

const tiles = files.filter(f => f.toLowerCase().endsWith('.png'));

const lines = tiles.map(f => {
    const name = f.replace(/\.[^.]+$/, '');
    return `import ${name} from "./${f}";`;
});

const objLines = [
    'export const tilesets = {',
    tiles.map(f => {
        const name = f.replace(/\.[^.]+$/, '');
        return `  "${name}": ${name},`;
    }).join('\n'),
    '};'
];

const output = [...lines, '', ...objLines].join('\n');
fs.writeFileSync(path.join(folder, 'tilesets.js'), output);

console.log('tilesets.js généré !');

const fs = require('fs');
const fileName = 'sample.txt';

// 1. CREATE (Write file)
fs.writeFileSync(fileName, 'Hello! This is the initial content.\n');
console.log('1. File created and data written.');

// 2. READ
const data = fs.readFileSync(fileName, 'utf8');
console.log('2. File Content:\n' + data);

// 3. UPDATE (Append data)
fs.appendFileSync(fileName, 'This is the appended line.\n');
console.log('3. File updated.');
console.log('Updated Content:\n' + fs.readFileSync(fileName, 'utf8'));

// 4. DELETE
fs.unlinkSync(fileName);
console.log('4. File deleted successfully.');

const fs = require('fs/promises');

async function main() {
  try {
    // Directory create
    await fs.mkdir('demo', { recursive: true });
    console.log('Directory created.');

    const file = 'demo/notes.txt';

    await fs.writeFile(file, 'FSD Workshop-I\n');       // Create
    console.log('File created.');

    console.log('Original content:');
    console.log(await fs.readFile(file, 'utf8'));       // Read

    await fs.appendFile(file, 'Learning Node.js file system module.\n'); // Update
    console.log('Updated content:');
    console.log(await fs.readFile(file, 'utf8'));

    console.log('Files in directory:', await fs.readdir('demo'));

    await fs.unlink(file);                              // Delete file
    console.log('File deleted.');

    await fs.rmdir('demo');                             // Delete directory
    console.log('Directory deleted.');
  } catch (error) {
    console.error('Error:', error.message);
  }
}

main();
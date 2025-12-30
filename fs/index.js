const fs = require('fs');
const fsPromises = require('fs').promises;
const path = require('path');

// ========== СИНХРОННЫЕ ФУНКЦИИ ==========
function writeFileSync(filePath, data) {
  fs.writeFileSync(filePath, data, 'utf8');
}

function readFileSync(filePath) {
  return fs.readFileSync(filePath, 'utf8');
}

function updateFileSync(filePath, newData) {
  fs.writeFileSync(filePath, newData, 'utf8');
}

function clearFileSync(filePath) {
  fs.writeFileSync(filePath, '', 'utf8');
}

function cleanFileSync(filePath) {
  let content = readFileSync(filePath);
  content = content.replace(/\d/g, '');
  content = content.toLowerCase();
  writeFileSync(filePath, content);
}

function copyFileSync(source, target) {
  const content = readFileSync(source);
  writeFileSync(target, content);
}

function createDirSync(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function removeDirSync(dirPath) {
  if (fs.existsSync(dirPath)) {
    fs.rmSync(dirPath, { recursive: true, force: true });
  }
}

function listFilesSync(rootPath = '.') {
  const files = [];
  const ignore = ['node_modules', '.git', '.vscode', '.env', '.env.*'];
  
  function walk(dir) {
    const items = fs.readdirSync(dir);
    for (const item of items) {
      if (ignore.includes(item)) continue;
      
      const fullPath = path.join(dir, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        walk(fullPath);
      } else {
        files.push(fullPath);
      }
    }
  }
  
  walk(rootPath);
  return files;
}

function cleanProjectSync(rootPath = '.') {
  const ignore = ['node_modules', '.git', '.vscode', '.env', 'package.json', 'package-lock.json'];
  const items = fs.readdirSync(rootPath);
  
  for (const item of items) {
    if (ignore.includes(item)) continue;
    
    const fullPath = path.join(rootPath, item);
    if (fs.statSync(fullPath).isDirectory()) {
      fs.rmSync(fullPath, { recursive: true, force: true });
    } else {
      fs.unlinkSync(fullPath);
    }
  }
}

// ========== АСИНХРОННЫЕ ФУНКЦИИ ==========
async function writeFileAsync(filePath, data) {
  await fsPromises.writeFile(filePath, data, 'utf8');
}

async function readFileAsync(filePath) {
  return await fsPromises.readFile(filePath, 'utf8');
}

async function updateFileAsync(filePath, newData) {
  await fsPromises.writeFile(filePath, newData, 'utf8');
}

async function clearFileAsync(filePath) {
  await fsPromises.writeFile(filePath, '', 'utf8');
}

async function cleanFileAsync(filePath) {
  let content = await readFileAsync(filePath);
  content = content.replace(/\d/g, '');
  content = content.toLowerCase();
  await writeFileAsync(filePath, content);
}

async function copyFileAsync(source, target) {
  const content = await readFileAsync(source);
  await writeFileAsync(target, content);
}

async function createDirAsync(dirPath) {
  try {
    await fsPromises.access(dirPath);
  } catch {
    await fsPromises.mkdir(dirPath, { recursive: true });
  }
}

async function removeDirAsync(dirPath) {
  try {
    await fsPromises.rm(dirPath, { recursive: true, force: true });
  } catch (err) {
    // Папки может не существовать
  }
}

async function listFilesAsync(rootPath = '.') {
  const files = [];
  const ignore = ['node_modules', '.git', '.vscode', '.env', '.env.*'];
  
  async function walk(dir) {
    const items = await fsPromises.readdir(dir);
    
    for (const item of items) {
      if (ignore.includes(item)) continue;
      
      const fullPath = path.join(dir, item);
      const stat = await fsPromises.stat(fullPath);
      
      if (stat.isDirectory()) {
        await walk(fullPath);
      } else {
        files.push(fullPath);
      }
    }
  }
  
  await walk(rootPath);
  return files;
}

async function cleanProjectAsync(rootPath = '.') {
  const ignore = ['node_modules', '.git', '.vscode', '.env', 'package.json', 'package-lock.json'];
  const items = await fsPromises.readdir(rootPath);
  
  for (const item of items) {
    if (ignore.includes(item)) continue;
    
    const fullPath = path.join(rootPath, item);
    const stat = await fsPromises.stat(fullPath);
    
    if (stat.isDirectory()) {
      await fsPromises.rm(fullPath, { recursive: true, force: true });
    } else {
      await fsPromises.unlink(fullPath);
    }
  }
}

// Экспорт всех функций
module.exports = {
  // Синхронные
  writeFileSync,
  readFileSync,
  updateFileSync,
  clearFileSync,
  cleanFileSync,
  copyFileSync,
  createDirSync,
  removeDirSync,
  listFilesSync,
  cleanProjectSync,
  
  // Асинхронные
  writeFileAsync,
  readFileAsync,
  updateFileAsync,
  clearFileAsync,
  cleanFileAsync,
  copyFileAsync,
  createDirAsync,
  removeDirAsync,
  listFilesAsync,
  cleanProjectAsync,
  
  writeFile: writeFileAsync,
  readFile: readFileAsync,
  updateFile: updateFileAsync,
  clearFile: clearFileAsync,
  cleanFile: cleanFileAsync,
  copyFile: copyFileAsync,
  createDir: createDirAsync,
  removeDir: removeDirAsync,
  listFiles: listFilesAsync,
  cleanProject: cleanProjectAsync
};
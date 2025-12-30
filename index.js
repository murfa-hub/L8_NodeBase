const env = process.env.NODE_ENV || 'development';
require('dotenv').config({ path: `.env.${env}` });

console.log('=== ЛАБОРАТОРНАЯ РАБОТА 8 ===');
console.log('Текущий режим:', process.env.MODE);
console.log('Имя:', process.env.NAME);
console.log('Фамилия:', process.env.SURNAME);
console.log('Группа:', process.env.GROUP);
console.log('Номер:', process.env.NUMBER);

const osModule = require('./os');
const fsModule = require('./fs');

console.log('\n=== Проверка памяти ===');
console.log('Память > 4GB?', osModule.hasMoreThan4GB());

console.log('\n=== Информация о системе (только для admin) ===');
osModule.checkModeAndRun();

console.log('\n=== Работа с файлами ===');
fsModule.writeFileSync('test.txt', 'Hello World 123 ABC');
console.log('Файл создан');

fsModule.cleanFileSync('test.txt');
console.log('Файл очищен от шума');
console.log('Содержимое:', fsModule.readFileSync('test.txt'));

console.log('\n=== Шифрование паролей ===');
const bcrypt = require('bcryptjs');

async function hashPasswords() {
  const passwords = Array(13).fill('myPassword123');
  const times = [];
  
  for (let i = 0; i < passwords.length; i++) {
    const start = Date.now();
    const hash = await bcrypt.hash(passwords[i], 10);
    const time = Date.now() - start;
    times.push(time);
    console.log(`Пароль ${i + 1}: ${time}ms`);
  }
  

  console.log('\n=== Анализ времени ===');
  console.log('Среднее время:', (times.reduce((a, b) => a + b) / times.length).toFixed(2), 'ms');
  console.log('Максимальное:', Math.max(...times), 'ms');
  console.log('Минимальное:', Math.min(...times), 'ms');
  console.log('\nВывод: первые хеши обычно дольше из-за инициализации библиотеки,');
  console.log('затем время стабилизируется. Разница может быть вызвана нагрузкой на CPU.');
}

hashPasswords();
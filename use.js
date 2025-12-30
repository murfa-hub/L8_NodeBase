const { fetchData } = require('./modules/fetchData');
const { sortStrings } = require('./modules/sort');
const fs = require('./modules/fsModule');

async function main() {
  console.log('=== use.js: Итоговая работа ===\n');
  
  console.log('1. Загрузка пользователей с JSONPlaceholder...');
  const result = await fetchData('https://jsonplaceholder.typicode.com/users');
  
  if (result.error) {
    console.error('Ошибка:', result.error);
    return;
  }
  
  const users = result.data;
  console.log(`   Загружено ${users.length} пользователей\n`);
  
  console.log('2. Сортировка пользователей по именам...');
  const names = users.map(u => u.name);
  const sortedNames = sortStrings(names);
  console.log('   Отсортированные имена:', sortedNames.slice(0, 3), '...\n');
  
  console.log('3. Создание структуры папок...');
  await fs.createDir('./users');
  console.log('   Папка users создана\n');
  
  console.log('4. Запись данных в файлы...');
  const emails = users.map(u => u.email);
  
  await Promise.all([
    fs.writeFile('./users/names.txt', sortedNames.join('\n')),
    fs.writeFile('./users/emails.txt', emails.join('\n'))
  ]);
  
  console.log('   Данные записаны в users/names.txt и users/emails.txt\n');
  
  console.log('5. Проверка записи...');
  const savedNames = await fs.readFile('./users/names.txt');
  const nameCount = savedNames.split('\n').length;
  console.log(`   В names.txt записано ${nameCount} имен`);
  
  console.log('\n=== ВСЕ ЗАДАНИЯ ВЫПОЛНЕНЫ ===');
  console.log('Структура проекта:');
  console.log(fs.listFilesSync().join('\n'));
}

main().catch(console.error);
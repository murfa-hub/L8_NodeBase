const os = require('os');

function getOSInfo() {
  console.log('=== Информация о системе ===');
  console.log('Платформа:', os.platform());
  console.log('Архитектура:', os.arch());
  console.log('Версия ОС:', os.version());
  console.log('Свободная память (GB):', (os.freemem() / 1024 ** 3).toFixed(2));
  console.log('Всего памяти (GB):', (os.totalmem() / 1024 ** 3).toFixed(2));
  console.log('Главная директория:', os.homedir());
  console.log('Имя хоста:', os.hostname());
  console.log('Время работы (часы):', (os.uptime() / 3600).toFixed(2));
  
  // Сетевые интерфейсы
  const networks = os.networkInterfaces();
  console.log('\nСетевые интерфейсы:');
  Object.keys(networks).forEach(interfaceName => {
    networks[interfaceName].forEach(net => {
      if (net.family === 'IPv4' && !net.internal) {
        console.log(`  ${interfaceName}: ${net.address}`);
      }
    });
  });
}

function hasMoreThan4GB() {
  const freeMemGB = os.freemem() / 1024 ** 3;
  return freeMemGB > 4;
}

function checkModeAndRun() {
  if (process.env.MODE === 'admin') {
    getOSInfo();
  } else {
    console.log('Доступ запрещён. Требуется режим admin.');
  }
}

module.exports = {
  getOSInfo,
  hasMoreThan4GB,
  checkModeAndRun
};
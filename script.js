const WebSocket = require('ws');

// Создаем сервер на порту 8080
const server = new WebSocket.Server({ port: 8080 });

server.on('connection', (socket) => {
    console.log('✅ Кто-то подключился к чату');

    // Слушаем сообщения от клиента
    socket.on('message', (data) => {
        const message = data.toString();
        console.log(`📩 Получено: ${message}`);

        // Отвечаем через 1 секунду, чтобы имитировать человека
        setTimeout(() => {
            const botResponse = `Бот: Ты написал "${message}". Я тебя понял!`;
            socket.send(botResponse);
        }, 1000);
    });

    socket.on('close', () => {
        console.log('❌ Пользователь отключился');
    });
});

console.log('🚀 Сервер запущен на ws://localhost:8080');
console.log('Не закрывай это окно терминала!');
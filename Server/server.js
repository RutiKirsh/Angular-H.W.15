import app from './app.js';
import http from 'http';
import WebSocketService from './services/websocket_service.js'
import RaffleService from './services/raffle_service.js';

const server = http.createServer(app);
const wsService = new WebSocketService(server);
const raffleService = new RaffleService(wsService);
wsService.on('message', (msg) =>{
  if(msg.topic === 'raffle')raffleService.start();
  if(msg.topic === 'stop')raffleService.stop();
});

const PORT = 3030;
console.log('Starting server...');
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

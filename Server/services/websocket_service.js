
import { WebSocketServer } from "ws";
import { EventEmitter } from 'events';

class WebSocketService extends EventEmitter {
    constructor(server){
        super();
        this.wss = new WebSocketServer({server});
        this.clients = new Set();

        this.wss.on('connection', socket =>{
            console.log('WS client connection');
            this.clients.add(socket);

            socket.on('close', () => {
                this.clients.delete(socket);
            });

            socket.on('message', msg => {
                console.log('From client:', msg.toString());
                try {
                    const parsedMsg = JSON.parse(msg.toString());
                    this.emit('message', parsedMsg);
                } catch(e) {
                    console.log('Failed to parse message:', e);
                }
            });
        });
    }

    broadcast(data){
        const message = JSON.stringify(data);
        this.clients.forEach(client => {
            if(client.readyState === 1){
                client.send(message);
            }
        });
    }
}

export default WebSocketService;
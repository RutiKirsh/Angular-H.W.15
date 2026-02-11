class RaffleService {
    constructor(webSocketService) {
        this.wsService = webSocketService;
        this.interval = null;
    }

    generateRandomNumber() {
        const min = 1;
        const max = 101;
        return Math.floor(Math.random() * (max - min)) + min;
    }

    start() {
        if (this.interval) return;
        this.interval = setInterval(() => {
            const number = this.generateRandomNumber();
            this.wsService.broadcast({
                topic: 'raffle',
                data: { number }
            });
        }, 2000);
    }
    stop() {
        clearInterval(this.interval);
        this.interval = null;
        this.wsService.broadcast({ topic: 'stop', data: {} });
    }
}
export default RaffleService;
interface ConnectionPool {
    websocket: {
        maxConnections: 1,
        reconnectStrategy: {
            initialDelay: 1000,
            maxDelay: 30000,
            multiplier: 1.5
        }
    };
    api: {
        maxConcurrent: 5,
        timeout: 10000
    }
}
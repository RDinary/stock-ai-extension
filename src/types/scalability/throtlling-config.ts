interface ThrottlingConfig {
    realtime: {
        maxUpdatesPerSecond: 10,
        batchSize: 50,
        priorityLevels: {
            watchlist: 1,    // highest
            viewed: 2,
            others: 3
        }
    };
    analysis: {
        maxConcurrent: 3,
        queueSize: 100,
        timeout: 30000
    }
}
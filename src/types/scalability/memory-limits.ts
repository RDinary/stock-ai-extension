interface MemoryLimits {
    maxCacheSize: '50MB',
    cleanupThreshold: '45MB',
    itemLimits: {
        stocks: 100,
        news: 1000,
        historical: 5000
    },
    pruningStrategy: {
        algorithm: 'LRU',
        checkInterval: '5m'
    }
}
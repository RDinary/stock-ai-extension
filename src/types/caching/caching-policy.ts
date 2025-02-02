interface CachingPolicy {
    realtime: {
        retention: '1 hour',
        granularity: '1 second',
        storage: 'memory'
    },
    intraday: {
        retention: '24 hours',
        granularity: '1 minute',
        storage: 'indexedDB'
    },
    historical: {
        retention: '30 days',
        granularity: '1 day',
        storage: 'indexedDB'
    }
}
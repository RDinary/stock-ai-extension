import { Queue } from 'typescript-collections';

interface L1Cache {
    storage: 'memory';
    maxSize: '10MB';
    items: {
        realtimePrices: Map<string, RealtimeIndicators>;
        activeStocks: Set<string>;
        recentUpdates: Queue<PriceUpdateMessage>;
    };
    evictionPolicy: {
        algorithm: 'LRU';
        checkInterval: '1m';
        maxAge: {
            prices: '1m',
            updates: '5m'
        };
    };
}
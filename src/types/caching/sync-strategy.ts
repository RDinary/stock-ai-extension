interface SyncStrategy {
    modes: {
        realtime: {
            interval: '1s';
            priority: 'high';
            fields: ['price', 'volume'];
        };
        periodic: {
            interval: '5m';
            priority: 'medium';
            fields: ['indicators', 'sentiment'];
        };
        background: {
            interval: '1h';
            priority: 'low';
            fields: ['fundamentals', 'historical'];
        };
    };
    conflict: {
        resolution: 'server_wins' | 'last_write_wins';
        mergeStrategy: {
            prices: 'newer';
            indicators: 'recalculate';
            analysis: 'combine';
        };
    };
}
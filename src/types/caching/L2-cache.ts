interface L2Cache {
    storage: 'indexedDB';
    databases: {
        stocks: {
            name: 'stocksDB';
            version: 1;
            stores: {
                prices: {
                    keyPath: ['ticker', 'timestamp'];
                    indexes: ['ticker', 'date'];
                };
                indicators: {
                    keyPath: ['ticker', 'type'];
                    indexes: ['updateTime'];
                };
            };
        };
        news: {
            name: 'newsDB';
            version: 1;
            stores: {
                articles: {
                    keyPath: 'id';
                    indexes: ['date', 'tickers'];
                };
            };
        };
    };
}
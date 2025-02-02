interface ComputationScheduler {
    jobs: {
        technicalIndicators: {
            frequency: '5m';
            priority: 'high';
            dependencies: ['price', 'volume'];
            indicators: [
                {
                    name: 'RSI';
                    period: 14;
                    weight: 1;
                },
                {
                    name: 'MovingAverage';
                    periods: [50, 200];
                    weight: 2;
                }
            ];
        };
        sentimentAnalysis: {
            frequency: '5m';
            priority: 'medium';
            batchSize: 10;
        };
        fundamentalAnalysis: {
            frequency: '1h';
            priority: 'low';
        };
    };
}
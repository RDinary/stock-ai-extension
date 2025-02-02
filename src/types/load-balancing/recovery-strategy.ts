interface RecoveryStrategy {
    monitoring: {
        metrics: ['cpu', 'memory', 'responseTime'];
        threshold: {
            warning: 0.7;
            critical: 0.9;
        };
    };
    actions: {
        warning: {
            cacheLifetime: 'increase';
            updateFrequency: 'reduce';
            features: 'selective';
        };
        critical: {
            cacheLifetime: 'maximum';
            updateFrequency: 'minimum';
            features: 'essential';
        };
    };
    recovery: {
        checkInterval: '1m';
        gradualRestore: true;
        steps: [
            {
                condition: 'load < 50%';
                duration: '5m';
                action: 'increase_features';
            },
            {
                condition: 'load < 30%';
                duration: '10m';
                action: 'normal_operation';
            }
        ];
    };
}
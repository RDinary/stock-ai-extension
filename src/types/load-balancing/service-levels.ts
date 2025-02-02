interface ServiceLevels {
    optimal: {
        updateFrequency: '1s';
        features: 'all';
        cacheStrategy: 'normal';
    };
    degraded: {
        updateFrequency: '5s';
        features: ['essential', 'important'];
        cacheStrategy: 'aggressive';
    };
    minimal: {
        updateFrequency: '30s';
        features: ['essential'];
        cacheStrategy: 'maximum';
    };
}
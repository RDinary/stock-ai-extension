interface ComputationWorker {
    type: 'technical' | 'sentiment' | 'fundamental';
    config: {
        maxConcurrent: 3;
        timeout: 5000;
        retryStrategy: {
            attempts: 3;
            backoff: 'exponential';
            initialDelay: 1000;
        };
    };
    errorHandling: {
        threshold: 0.1;  // 10% error rate
        cooldown: '1m';
        fallbackStrategy: 'use_cache';
    };
}
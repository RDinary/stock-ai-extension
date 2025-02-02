interface LoadBalancing {
    websocket: {
        maxConnectionsPerClient: 1;
        reconnectionStrategy: {
            initialDelay: 1000;
            maxDelay: 30000;
            factor: 1.5;
        };
    };
    api: {
        distribution: 'round_robin';
        healthCheck: {
            interval: '30s';
            timeout: 5000;
            unhealthyThreshold: 3;
        };
    };
}
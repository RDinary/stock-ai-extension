interface RateLimits {
    api: {
        requests: 100,
        window: '1m'
    };
    websocket: {
        messages: 50,
        window: '1s'
    };
    analysis: {
        requests: 20,
        window: '1m'
    }
}
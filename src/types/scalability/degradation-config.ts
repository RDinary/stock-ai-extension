interface DegradationConfig {
    levels: {
        normal: {
            updateFrequency: '1s',
            features: ['all']
        },
        high: {
            updateFrequency: '5s',
            features: ['critical']
        },
        extreme: {
            updateFrequency: '30s',
            features: ['essential']
        }
    },
    triggers: {
        cpu: 80,            // CPU usage percentage
        memory: 85,         // Memory usage percentage
        responseTime: 5000  // API response time (ms)
    }
}
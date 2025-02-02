interface ValidationRules {
    price: {
        range: [0, 1000000],
        changeThreshold: 0.2,    // 20% max change
        validationPeriod: '1m'   // חלון זמן לבדיקה
    };
    volume: {
        maxSpike: 5,             // maximum volume multiplier
        validationPeriod: '5m'
    };
    sentiment: {
        range: [-1, 1],
        confidenceThreshold: 0.6
    }
}
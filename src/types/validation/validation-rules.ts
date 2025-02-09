const ValidationRules = {
    ticker: /^[A-Z]{1,5}$/,
    price: {
        min: 0,
        max: 1000000
    },
    sentiment: {
        min: -1,
        max: 1
    },
    confidence: {
        min: 0,
        max: 1
    }
};

export default ValidationRules;
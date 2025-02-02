interface CachedIndicators {
    // מחושב פעם ב-5 דקות
    RSI: number;
    MovingAverages: {
        MA50: number;
        MA200: number;
    };
    // מחושב פעם בשעה
    volatility: number;
    beta: number;
}
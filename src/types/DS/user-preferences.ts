interface UserPreferences {
    userId: string;         // Anonymous user identifier
    watchlist: string[];    // Watched stock tickers
    alertSettings: {
        priceThreshold: number; // % change for alerts
        sentimentThreshold: number; // Sentiment score threshold
        enableRealtime: boolean;   // Real-time updates
    };
    customization: {
        theme: 'light' | 'dark';
        defaultView: 'summary' | 'detailed';
        language: string;
    };
} 
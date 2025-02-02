export interface Stock {
    ticker: string;           // Stock symbol (e.g., "AAPL")
    companyName: string;      // Full company name
    lastUpdated: EpochTimeStamp;   // Last data update timestamp
    price: {
        current: number;      // Current price
        previousClose: number;// Previous closing price
        change: number;      // Price change
        changePercent: number;// Percentage change
    };
    metadata: {
        sector: string;      // Company sector
        industry: string;    // Industry classification
        marketCap: number;   // Market capitalization
    };
    priceHistory: {
        daily: PricePoint[];    // יומי - 30 ימים אחרונים
        hourly: PricePoint[];   // שעתי - 24 שעות אחרונות
        minutes: PricePoint[];  // דקתי - שעה אחרונה
    };
    technicalIndicators: {
        movingAverages: {
            ma50: number;
            ma200: number;
        };
        rsi: number;
        volume: {
            avg30Days: number;
            current: number;
        };
    };
    fundamentals: {
        pe: number;
        eps: number;
        beta: number;
        dividendYield: number;
        nextEarningsDate?: Date;
    };
}

interface PricePoint {
    timestamp: EpochTimeStamp;
    open: number;
    high: number;
    low: number;
    close: number;
    volume: number;
} 

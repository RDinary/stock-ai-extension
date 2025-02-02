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
}
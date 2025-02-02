export interface NewsItem {
    id: string;              // Unique news ID
    timestamp: EpochTimeStamp;    // Publication timestamp
    title: string;          // News headline
    source: string;         // News source
    url: string;            // Original article URL
    tickers: string[];      // Referenced stock symbols
    sentiment: {
        score: number;      // -1 to 1 sentiment score
        confidence: number; // 0 to 1 confidence score
        source: 'local' | 'api'; // Analysis source
    };
    summary?: string;       // AI-generated summary
    impact: {
        marketImpact: 'high' | 'medium' | 'low';
        priceEffect: 'positive' | 'negative' | 'neutral';
        confidence: number;
    };
    categories: string[];  // e.g., ['earnings', 'merger', 'management']
    relatedNews: string[]; // קישור לחדשות קשורות
}


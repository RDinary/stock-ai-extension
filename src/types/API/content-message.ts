interface ContentMessage {
    type: 'TICKERS_DETECTED' | 'NEWS_FOUND' | 'PAGE_INFO';
    data: {
        tickers?: string[];
        newsItems?: NewsItem[];
        pageUrl?: string;
    };
}
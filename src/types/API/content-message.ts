import { NewsItem } from "../DS/news-item";

export interface ContentMessage {
    type: 'TICKERS_DETECTED' | 'NEWS_FOUND' | 'PAGE_INFO' | 'GET_STOCK_DATA';
    data: {
        tickers?: string[];
        newsItems?: NewsItem[];
        pageUrl?: string;
    };
}
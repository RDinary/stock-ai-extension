import { Stock } from '../types/DS/stock';
import { NewsItem } from '../types/DS/news-item';
import { ApiResponse } from '../types/error/error-response';

export interface IAPIService {
    fetchStockData(ticker: string): Promise<ApiResponse<Stock>>;
    fetchNewsData(ticker: string): Promise<ApiResponse<NewsItem[]>>;
    fetchBatchStockData(tickers: string[]): Promise<ApiResponse<Map<string, Stock>>>;
}
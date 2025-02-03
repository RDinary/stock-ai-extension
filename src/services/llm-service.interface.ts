import { NewsItem } from '../types/DS/news-item';
import { ApiResponse } from '../types/error/error-response';

export interface ILLMService {
    analyzeSentiment(newsItem: NewsItem): Promise<ApiResponse<NewsItem>>;
    analyzeBatchSentiment(newsItems: NewsItem[]): Promise<ApiResponse<NewsItem[]>>;
    generateSummary(text: string): Promise<ApiResponse<string>>;
}
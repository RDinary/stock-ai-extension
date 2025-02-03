import { IAPIService } from '../services/api-service.interface';
import { Stock } from '../types/DS/stock';
import { NewsItem } from '../types/DS/news-item';
import { ApiResponse, ErrorCode } from '../types/error/error-response';
import { ValidationUtils } from '../utils/validation';


export class YahooFinanceService implements IAPIService {
    private static instance: YahooFinanceService;
    private readonly API_KEY: string;
    private readonly BASE_URL = 'https://yfapi.net/v6';

    private constructor() {
        this.API_KEY = process.env.YAHOO_FINANCE_API_KEY || '';
        if (!this.API_KEY) {
            console.error('Yahoo Finance API key not found');
        }
    }

    public static getInstance(): YahooFinanceService {
        if (!YahooFinanceService.instance) {
            YahooFinanceService.instance = new YahooFinanceService();
        }
        return YahooFinanceService.instance;
    }

    public async fetchStockData(ticker: string): Promise<ApiResponse<Stock>> {
        const startTime = Date.now();
        try {
            const response = await fetch(`${this.BASE_URL}/finance/quote?symbols=${ticker}`, {
                headers: {
                    'x-api-key': this.API_KEY,
                    'Accept': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            const stockData = this.transformYahooData(data);

            return {
                success: true,
                data: stockData,
                metadata: {
                    requestId: crypto.randomUUID(),
                    processingTime: Date.now() - startTime,
                    cached: false
                }
            };
        } catch (error) {
            return {
                success: false,
                error: {
                    code: ErrorCode.API_TIMEOUT,
                    message: error instanceof Error ? error.message : 'Unknown error',
                    timestamp: Date.now(),
                    retry: true
                },
                metadata: {
                    requestId: crypto.randomUUID(),
                    processingTime: Date.now() - startTime,
                    cached: false
                }
            };
        }
    }

    public async fetchNewsData(ticker: string): Promise<ApiResponse<NewsItem[]>> {
        const startTime = Date.now();
        try {
            const response = await fetch(`${this.BASE_URL}/finance/news?symbols=${ticker}`, {
                headers: {
                    'x-api-key': this.API_KEY,
                    'Accept': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            const newsItems = this.transformYahooNewsData(data);

            return {
                success: true,
                data: newsItems,
                metadata: {
                    requestId: crypto.randomUUID(),
                    processingTime: Date.now() - startTime,
                    cached: false
                }
            };
        } catch (error) {
            return {
                success: false,
                error: {
                    code: ErrorCode.API_TIMEOUT,
                    message: error instanceof Error ? error.message : 'Unknown error',
                    timestamp: Date.now(),
                    retry: true
                },
                metadata: {
                    requestId: crypto.randomUUID(),
                    processingTime: Date.now() - startTime,
                    cached: false
                }
            };
        }
    }

    public async fetchBatchStockData(tickers: string[]): Promise<ApiResponse<Map<string, Stock>>> {
        const startTime = Date.now();
        try {
            const response = await fetch(`${this.BASE_URL}/finance/quote?symbols=${tickers.join(',')}`, {
                headers: {
                    'x-api-key': this.API_KEY,
                    'Accept': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            const stocksMap = this.transformYahooBatchData(data);

            return {
                success: true,
                data: stocksMap,
                metadata: {
                    requestId: crypto.randomUUID(),
                    processingTime: Date.now() - startTime,
                    cached: false
                }
            };
        } catch (error) {
            return {
                success: false,
                error: {
                    code: ErrorCode.API_TIMEOUT,
                    message: error instanceof Error ? error.message : 'Unknown error',
                    timestamp: Date.now(),
                    retry: true
                },
                metadata: {
                    requestId: crypto.randomUUID(),
                    processingTime: Date.now() - startTime,
                    cached: false
                }
            };
        }
    }

    private transformYahooData(data: any): Stock {
        if (!data?.quoteResponse?.result?.[0]) {
            throw new Error('Invalid Yahoo Finance API response structure');
        }

        const quote = data.quoteResponse.result[0];
        if (!ValidationUtils.isValidQuote(quote)) {
            throw new Error('Invalid quote data structure');
        }

        return {
            ticker: quote.symbol,
            companyName: quote.longName,
            lastUpdated: quote.regularMarketTime * 1000,
            price: {
                current: quote.regularMarketPrice,
                previousClose: quote.previousClose,
                change: quote.regularMarketChange,
                changePercent: quote.regularMarketChangePercent
            },
            metadata: {
                sector: quote.sector,
                industry: quote.industry,
                marketCap: quote.marketCap
            }
        };
    }

    private transformYahooNewsData(data: any): NewsItem[] {
        if (!data?.news || !Array.isArray(data.news)) {
            throw new Error('Invalid Yahoo Finance News API response structure');
        }

        return data.news
            .filter((item: any) => ValidationUtils.isValidNewsItem(item))
            .map((item: any) => ({
                id: item.uuid,
                timestamp: new Date(item.providerPublishTime * 1000).getTime(),
                title: item.title,
                source: item.publisher,
                url: item.link,
                tickers: item.relatedTickers || [],
                sentiment: {
                    score: 0,
                    confidence: 0,
                    source: 'api'
                },
                summary: item.summary || ''
            }));
    }

    private transformYahooBatchData(data: any): Map<string, Stock> {
        if (!data?.quoteResponse?.result || !Array.isArray(data.quoteResponse.result)) {
            throw new Error('Invalid Yahoo Finance Batch API response structure');
        }

        const stocksMap = new Map<string, Stock>();
        const quotes = data.quoteResponse.result;

        for (const quote of quotes) {
            if (!ValidationUtils.isValidQuote(quote)) {
                console.warn(`Skipping invalid quote data for symbol: ${quote?.symbol || 'unknown'}`);
                continue;
            }

            stocksMap.set(quote.symbol, {
                ticker: quote.symbol,
                companyName: quote.longName,
                lastUpdated: quote.regularMarketTime * 1000,
                price: {
                    current: quote.regularMarketPrice,
                    previousClose: quote.previousClose,
                    change: quote.regularMarketChange,
                    changePercent: quote.regularMarketChangePercent
                },
                metadata: {
                    sector: quote.sector,
                    industry: quote.industry,
                    marketCap: quote.marketCap
                }
            });
        }

        return stocksMap;
    }
}
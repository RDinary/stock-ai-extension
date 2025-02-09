import { ContentMessage } from '../types/API/content-message.js';
import { ApiResponse } from '../types/error/error-response.js';
import { ErrorCode } from '../types/error/error-response.js';
import { Stock } from '../types/DS/stock.js';
import { NewsItem } from '../types/DS/news-item.js';

class BackgroundManager {
    private static instance: BackgroundManager;
    private activeStocks: Set<string> = new Set();
    private stockCache: Map<string, Stock> = new Map();
    private newsCache: Map<string, NewsItem[]> = new Map();

    private constructor() {
        this.initializeListeners();
    }

    public static getInstance(): BackgroundManager {
        if (!BackgroundManager.instance) {
            BackgroundManager.instance = new BackgroundManager();
        }
        return BackgroundManager.instance;
    }

    private initializeListeners(): void {
        chrome.runtime.onMessage.addListener(
            (message: ContentMessage, sender, sendResponse) => {
                this.handleMessage(message, sender, sendResponse);
                return true; // Keep the message channel open for async response
            }
        );
    }

    private async handleMessage(
        message: ContentMessage, 
        sender: chrome.runtime.MessageSender, 
        sendResponse: (response: ApiResponse<any>) => void
    ): Promise<void> {
        try {
            switch (message.type) {
                case 'TICKERS_DETECTED':
                    if (!message.data.tickers){
                        sendResponse({ 
                            success: false,
                            error: {
                                code: ErrorCode.INVALID_DATA,
                                message: 'No tickers found in message',
                                timestamp: Date.now(),
                                retry: false
                            },
                            metadata: {
                                requestId: crypto.randomUUID(),
                                processingTime: 0,
                                cached: false
                            }
                        });
                        return;
                    }
                    await this.handleNewTickers(message.data.tickers);
                    sendResponse({ 
                        success: true, 
                        metadata: {
                            requestId: crypto.randomUUID(),
                            processingTime: 0,
                            cached: false
                        }
                    });
                    break;

                case 'NEWS_FOUND':
                    if (!message.data.newsItems){
                        sendResponse({ 
                            success: false,
                            error: {
                                code: ErrorCode.INVALID_DATA,
                                message: 'No news items found in message',
                                timestamp: Date.now(),
                                retry: false
                            },
                            metadata: {
                                requestId: crypto.randomUUID(),
                                processingTime: 0,
                                cached: false
                            }
                        });
                        return;
                    }
                    await this.handleNewsItems(message.data.newsItems);
                    sendResponse({ 
                        success: true,
                        metadata: {
                            requestId: crypto.randomUUID(),
                            processingTime: 0,
                            cached: false
                        }
                    });
                    break;

                case 'GET_STOCK_DATA':
                    const stockData = Array.from(this.stockCache.values());
                    sendResponse({ 
                        success: true,
                        data: stockData,
                        metadata: {
                            requestId: crypto.randomUUID(),
                            processingTime: 0,
                            cached: true
                        }
                    });
                    break;

                default:
                    sendResponse({ 
                        success: false,
                        error: {
                            code: ErrorCode.INVALID_MESSAGE_TYPE,
                            message: `Unknown message type: ${message.type}`,
                            timestamp: Date.now(),
                            retry: false
                        },
                        metadata: {
                            requestId: crypto.randomUUID(),
                            processingTime: 0,
                            cached: false
                        }
                    });
            }
        } catch (error) {
            sendResponse({
                success: false,
                error: {
                    code: ErrorCode.ProcessingError,
                    message: error instanceof Error ? error.message : 'Unknown error',
                    timestamp: Date.now(),
                    retry: true
                },
                metadata: {
                    requestId: crypto.randomUUID(),
                    processingTime: 0,
                    cached: false
                }
            });
        }
    }

    private async handleNewTickers(tickers: string[]): Promise<void> {
        for (const ticker of tickers) {
            if (!this.activeStocks.has(ticker)) {
                this.activeStocks.add(ticker);
                await this.fetchStockData(ticker);
            }
        }
    }

    private async handleNewsItems(newsItems: NewsItem[]): Promise<void> {
        for (const item of newsItems) {
            if (!this.newsCache.has(item.id)) {
                await this.analyzeNewsItem(item);
            }
        }
    }

    private async fetchStockData(ticker: string): Promise<void> {
        // TODO: Implement API call to fetch stock data
        // This will be implemented when we add the API service layer
        console.log(`Fetching data for ${ticker}`);
    }

    private async analyzeNewsItem(item: NewsItem): Promise<void> {
        // TODO: Implement LLM analysis of news items
        // This will be implemented when we add the LLM service layer
        console.log(`Analyzing news item: ${item.id}`);
    }
}

// Initialize background script
const backgroundManager = BackgroundManager.getInstance();
export default BackgroundManager;
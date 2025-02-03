import OpenAI from 'openai';
import { ILLMService } from './llm-service.interface';
import { NewsItem } from '../types/DS/news-item';
import { ApiResponse, ErrorCode } from '../types/error/error-response';

interface SentimentAnalysis {
    score: number;
    confidence: number;
    source: "local" | "api";
}

export class OpenAIService implements ILLMService {
    private static instance: OpenAIService;
    private openai: OpenAI;
    private readonly BATCH_SIZE = 5;
    private readonly MAX_RETRIES = 3;
    private readonly RETRY_DELAY = 1000;

    private constructor() {
        this.openai = new OpenAI({
            apiKey: process.env.OPENAI_API_KEY || '',
        });
    }


    public static getInstance(): OpenAIService {
        if (!OpenAIService.instance) {
            OpenAIService.instance = new OpenAIService();
        }
        return OpenAIService.instance;
    }

    public async analyzeSentiment(newsItem: NewsItem): Promise<ApiResponse<NewsItem>> {
        const startTime = Date.now();
        try {
            const sentiment = await this.retryOperation(
                async () => {
                    const response = await this.openai.chat.completions.create({
                        model: "gpt-3.5-turbo",
                        messages: [
                            {
                                role: "system",
                                content: "You are a financial sentiment analyzer. Analyze the sentiment of news articles and provide a JSON response with the following structure: { score: number between -1 and 1, confidence: number between 0 and 1 }"
                            },
                            {
                                role: "user",
                                content: `Analyze the sentiment of this news article: ${newsItem.title}`
                            }
                        ],
                        response_format: { type: "json_object" }
                    });
    
                    const aiResponse = JSON.parse(response.choices[0]?.message?.content || '{}');
                    
                    return {
                        score: aiResponse.score || 0,
                        confidence: aiResponse.confidence || 0,
                        source: "api" as const
                    };
                },
                'Failed to analyze sentiment'
            );
    
            return {
                success: true,
                data: {
                    ...newsItem,
                    sentiment
                },
                metadata: {
                    requestId: crypto.randomUUID(),
                    processingTime: Date.now() - startTime,
                    cached: false
                }
            };
        } catch (error: unknown) {
            const errorMessage = error instanceof Error 
                ? error.message 
                : 'Unknown error occurred';
            
            return {
                success: false,
                error: {
                    code: ErrorCode.API_ERROR,
                    message: errorMessage,
                    timestamp: Date.now(),
                    retry: false // We've already tried retrying
                },
                metadata: {
                    requestId: crypto.randomUUID(),
                    processingTime: Date.now() - startTime,
                    cached: false
                }
            };
        }
    }

    public async analyzeBatchSentiment(newsItems: NewsItem[]): Promise<ApiResponse<NewsItem[]>> {
        const startTime = Date.now();
        const results: NewsItem[] = [];

        try {
            // Process in batches to avoid rate limits
            for (let i = 0; i < newsItems.length; i += this.BATCH_SIZE) {
                const batch = newsItems.slice(i, i + this.BATCH_SIZE);
                const promises = batch.map(item => this.analyzeSentiment(item));
                const batchResults = await Promise.all(promises);

                for (const result of batchResults) {
                    if (result.success && result.data) {
                        results.push(result.data);
                    }
                }

                // Add delay between batches to respect rate limits
                if (i + this.BATCH_SIZE < newsItems.length) {
                    await new Promise(resolve => setTimeout(resolve, this.RETRY_DELAY));
                }
            }

            return {
                success: true,
                data: results,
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
    private async retryOperation<T>(
        operation: () => Promise<T>,
        errorMessage: string
    ): Promise<T> {
        let lastError: Error | undefined;
        
        for (let attempt = 1; attempt <= this.MAX_RETRIES; attempt++) {
            try {
                return await operation();
            } catch (error) {
                lastError = error instanceof Error ? error : new Error('Unknown error');
                
                // Don't retry if we're on our last attempt
                if (attempt === this.MAX_RETRIES) break;
                
                // Wait before retrying, with exponential backoff
                await new Promise(resolve => 
                    setTimeout(resolve, this.RETRY_DELAY * Math.pow(2, attempt - 1))
                );
            }
        }
        
        throw new Error(`${errorMessage}: ${lastError?.message}`);
    }
    
    public async generateSummary(text: string): Promise<ApiResponse<string>> {
        const startTime = Date.now();
        try {
            const summary = await this.retryOperation(
                async () => {
                    const completion = await this.openai.chat.completions.create({
                        model: "gpt-4",
                        messages: [{
                            role: "system",
                            content: "Summarize this financial news article in 2-3 sentences."
                        }, {
                            role: "user",
                            content: text
                        }],
                        temperature: 0.3,
                        max_tokens: 150
                    });
    
                    const content = completion.choices[0]?.message?.content;
                    if (!content) throw new Error('No response from OpenAI');
                    return content;
                },
                'Failed to generate summary'
            );
    
            return {
                success: true,
                data: summary,
                metadata: {
                    requestId: crypto.randomUUID(),
                    processingTime: Date.now() - startTime,
                    cached: false
                }
            };
        } catch (error: unknown) {
            const errorMessage = error instanceof Error 
                ? error.message 
                : 'Unknown error occurred';
                
            return {
                success: false,
                error: {
                    code: ErrorCode.API_ERROR,
                    message: errorMessage,
                    timestamp: Date.now(),
                    retry: false // We've already tried retrying
                },
                metadata: {
                    requestId: crypto.randomUUID(),
                    processingTime: Date.now() - startTime,
                    cached: false
                }
            };
        }
    }

    private createSentimentPrompt(newsItem: NewsItem): string {
        return `
Title: ${newsItem.title}
Summary: ${newsItem.summary}
Related Stocks: ${newsItem.tickers.join(', ')}

Analyze the sentiment of this news article for the mentioned stocks.
Consider the impact on stock price, market sentiment, and investor confidence.
`;
    }
}
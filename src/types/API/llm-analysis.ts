// Request
interface LLMAnalysisRequest {
    text: string;
    tickers: string[];
    context: {
        marketCondition: 'bull' | 'bear';
        sectorPerformance: number;
        recentNews: {
            ticker: string;
            headlines: string[];
        }[];
        technicalContext: {
            trendDirection: 'up' | 'down' | 'sideways';
            volatility: number;
            volumeChange: number;
        };
    };
    analysisType: 'quick' | 'detailed';
    language?: string;
}

// Response
interface LLMAnalysisResponse {
    status: 'success' | 'error';
    sentiment: {
        score: number;
        confidence: number;
        analysis: {
            summary: string;
            keyPoints: string[];
            risks: string[];
            opportunities: string[];
            technicalFactors: string[];
            fundamentalFactors: string[];
        };
        timeSensitivity: 'immediate' | 'day' | 'week' | 'long-term';
    };
    processingTime: number;
    suggestedActions?: {
        type: 'watch' | 'research' | 'alert';
        reason: string;
    }[];
}
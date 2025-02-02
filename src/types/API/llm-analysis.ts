// Request
interface LLMAnalysisRequest {
    "text": string,          // News article text
    "tickers": string[],     // Referenced stocks
    "context": {             // Optional market context
        "marketCondition": "bull" | "bear",
        "sectorPerformance": number
    }
}

// Response
interface LLMAnalysisResponse {
    "status": "success" | "error",
    "sentiment": {
        "score": number,     // -1 to 1
        "confidence": number,// 0 to 1
        "analysis": {
            "summary": string,
            "keyPoints": string[],
            "risks": string[]
        }
    },
    "processingTime": number // ms
}
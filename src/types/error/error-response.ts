enum ErrorCode {
    API_TIMEOUT = 'API_TIMEOUT',
    RATE_LIMIT = 'RATE_LIMIT',
    INVALID_DATA = 'INVALID_DATA',
    NETWORK_ERROR = 'NETWORK_ERROR',
    WEBSOCKET_DISCONNECT = 'WEBSOCKET_DISCONNECT'
}

interface ErrorResponse {
    code: ErrorCode;
    message: string;
    timestamp: EpochTimeStamp;
    context?: any;
    retry?: boolean;
}

interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: ErrorResponse;
    metadata: {
        requestId: string;
        processingTime: number;
        cached: boolean;
    };
}
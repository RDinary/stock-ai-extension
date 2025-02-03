export enum ErrorCode {
    API_ERROR = 'API_ERROR',
    API_TIMEOUT = 'API_TIMEOUT',
    RATE_LIMIT = 'RATE_LIMIT',
    INVALID_DATA = 'INVALID_DATA',
    NETWORK_ERROR = 'NETWORK_ERROR',
    WEBSOCKET_DISCONNECT = 'WEBSOCKET_DISCONNECT',
    INVALID_MESSAGE_TYPE = 'INVALID_MESSAGE_TYPE',
    ProcessingError = 'ProcessingError',
}

interface ErrorResponse {
    code: ErrorCode;
    message: string;
    timestamp: EpochTimeStamp;
    context?: any;
    retry?: boolean;
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: ErrorResponse;
    metadata: {
        requestId: string;
        processingTime: number;
        cached: boolean;
    };
}
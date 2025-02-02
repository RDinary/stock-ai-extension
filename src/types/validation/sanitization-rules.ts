interface SanitizationRules {
    stripHtml: (text: string) => string;
    normalizePrice: (price: number) => number;
    validateTicker: (ticker: string) => boolean;
    sanitizeUrl: (url: string) => string;
}
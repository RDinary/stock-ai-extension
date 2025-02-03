export class ValidationUtils {
    static isValidQuote(quote: any): boolean {
        return (
            quote &&
            typeof quote.symbol === 'string' &&
            typeof quote.longName === 'string' &&
            typeof quote.regularMarketTime === 'number' &&
            typeof quote.regularMarketPrice === 'number' &&
            typeof quote.previousClose === 'number' &&
            typeof quote.regularMarketChange === 'number' &&
            typeof quote.regularMarketChangePercent === 'number' &&
            typeof quote.sector === 'string' &&
            typeof quote.industry === 'string' &&
            typeof quote.marketCap === 'number'
        );
    }

    static isValidNewsItem(item: any): boolean {
        return (
            item &&
            typeof item.uuid === 'string' &&
            typeof item.providerPublishTime === 'number' &&
            typeof item.title === 'string' &&
            typeof item.publisher === 'string' &&
            typeof item.link === 'string' &&
            Array.isArray(item.relatedTickers)
        );
    }
}
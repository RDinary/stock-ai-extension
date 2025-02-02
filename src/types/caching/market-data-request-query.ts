interface MarketDataRequestQuery {
    tickers: string[];  // Array of stock symbols
    fields: string[];   // Array of requested data fields
    interval: string;   // Time interval (e.g., "daily", "hourly")
  }
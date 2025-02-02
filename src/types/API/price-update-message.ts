interface Trade {
    size: number;
    price: number;
    time: EpochTimeStamp;
  }
  
  interface PriceUpdateData {
    price: number;
    volume: number;
    timestamp: EpochTimeStamp;
    trades: Trade[];
  }
 
  interface PriceUpdateMessage {
    type: "price_update";
    ticker: string;
    data: PriceUpdateData;
  }
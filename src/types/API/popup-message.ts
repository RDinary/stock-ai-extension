import {Stock} from '../DS/stock.ts';
import {NewsItem} from '../DS/news-item.ts';



interface PopupMessage {
    type: 'DATA_UPDATE' | 'ANALYSIS_COMPLETE' | 'ERROR';
    payload: {
        stocks?: Stock[];
        news?: NewsItem[];
        analysis?: {
            sentiment: number;
            summary: string;
        };
        error?: {
            code: string;
            message: string;
        };
    };
}
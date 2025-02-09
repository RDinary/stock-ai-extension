import ValidationRules from '../types/validation/validation-rules.js';
import { ContentMessage } from '../types/API/content-message.js';
/// <reference types="chrome"/>

class ContentScriptManager {
    private static instance: ContentScriptManager;
    private tickerRegex = ValidationRules.ticker;
    
    private constructor() {
        this.initializeListeners();
    }

    public static getInstance(): ContentScriptManager {
        if (!ContentScriptManager.instance) {
            ContentScriptManager.instance = new ContentScriptManager();
        }
        return ContentScriptManager.instance;
    }

    private initializeListeners(): void {
        document.addEventListener('DOMContentLoaded', () => {
            this.scanForTickers();
        });

        // Observe DOM changes for dynamic content
        const observer = new MutationObserver(() => {
            this.scanForTickers();
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    private scanForTickers(): void {
        const text = document.body.innerText;
        const potentialTickers = text.match(/\b[A-Z]{1,5}\b/g) || [];
        
        const validTickers = potentialTickers.filter(ticker => 
            this.tickerRegex.test(ticker)
        );

        if (validTickers.length > 0) {
            const message: ContentMessage = {
                type: 'TICKERS_DETECTED',
                data: {
                    tickers: Array.from(new Set(validTickers)),
                    pageUrl: window.location.href
                }
            };

            chrome.runtime.sendMessage(message);
        }
    }
}

// Initialize content script
const contentScript = ContentScriptManager.getInstance();
export default contentScript;
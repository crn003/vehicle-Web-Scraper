import { DOMParser } from '@xmldom/xmldom';
import xpath from 'xpath';
import { ScraperStrategy } from '../interfaces/ScraperStrategy';
import { VehicleSummary, VehicleDetails } from '../models/types';

export class ScraperEngine {
    private strategy: ScraperStrategy;

    constructor(strategy: ScraperStrategy) {
        this.strategy = strategy;
    }

    private async fetchHtml(url: string): Promise<string> {
        const response = await fetch(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
        });
        if (!response.ok) {
            throw new Error(`Failed to fetch ${url}: ${response.statusText}`);
        }
        return response.text();
    }

    public async scrapeSearch(url: string): Promise<VehicleSummary[]> {
        const html = await this.fetchHtml(url);
        const doc = new DOMParser().parseFromString(html);
        return this.strategy.getSearchScraper(doc);
    }

    public async scrapeDetail(url: string): Promise<VehicleDetails> {
        const html = await this.fetchHtml(url);
        const doc = new DOMParser().parseFromString(html);
        return this.strategy.getDetailScraper(doc);
    }
}
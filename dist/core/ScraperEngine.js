"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScraperEngine = void 0;
const xmldom_1 = require("@xmldom/xmldom");
class ScraperEngine {
    constructor(strategy) {
        this.strategy = strategy;
    }
    async fetchHtml(url) {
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
    async scrapeSearch(url) {
        const html = await this.fetchHtml(url);
        const doc = new xmldom_1.DOMParser().parseFromString(html);
        return this.strategy.getSearchScraper(doc);
    }
    async scrapeDetail(url) {
        const html = await this.fetchHtml(url);
        const doc = new xmldom_1.DOMParser().parseFromString(html);
        return this.strategy.getDetailScraper(doc);
    }
}
exports.ScraperEngine = ScraperEngine;

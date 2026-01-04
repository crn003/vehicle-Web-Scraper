"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MockStrategy = void 0;
const xpath_1 = __importDefault(require("xpath"));
class MockStrategy {
    getSearchScraper(doc) {
        const select = xpath_1.default.useNamespaces({ 'html': 'http://www.w3.org/1999/xhtml' });
        const nodes = select('//div[contains(@class, "listing-item")]', doc);
        if (!nodes || nodes.length === 0) {
            return [];
        }
        return nodes.map((node) => {
            const urlNode = select('.//a/@href', node);
            const titleNode = select('.//h4/text()', node);
            const priceNode = select('.//div[contains(@class, "price")]/text()', node);
            const url = urlNode && Array.isArray(urlNode) && urlNode.length > 0 ? urlNode[0].nodeValue || '' : '';
            const title = titleNode && Array.isArray(titleNode) && titleNode.length > 0 ? titleNode[0].nodeValue?.trim() || '' : '';
            const price = priceNode && Array.isArray(priceNode) && priceNode.length > 0 ? priceNode[0].nodeValue?.trim() || null : null;
            return { url, title, price };
        });
    }
    getDetailScraper(doc) {
        // Not implemented for this mock
        return {
            url: '',
            title: '',
            price: null,
            odometer: null,
            stockNumber: null,
            images: [],
            description: null,
        };
    }
}
exports.MockStrategy = MockStrategy;

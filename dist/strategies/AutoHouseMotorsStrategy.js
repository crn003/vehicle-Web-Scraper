"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AutoHouseMotorsStrategy = void 0;
const xpath_1 = __importDefault(require("xpath"));
class AutoHouseMotorsStrategy {
    getSearchScraper(doc) {
        const select = xpath_1.default.useNamespaces({ 'html': 'http://www.w3.org/1999/xhtml' });
        const nodes = select('//div[contains(@class, "vehicle-item")]', doc);
        if (!nodes || nodes.length === 0) {
            return [];
        }
        return nodes.map((node) => {
            const urlNode = select('.//a/@href', node);
            const titleNode = select('.//h3/a/text()', node);
            const priceNode = select('.//span[contains(@class, "price")]/text()', node);
            const url = urlNode && Array.isArray(urlNode) && urlNode.length > 0 ? urlNode[0].nodeValue || '' : '';
            const title = titleNode && Array.isArray(titleNode) && titleNode.length > 0 ? titleNode[0].nodeValue?.trim() || '' : '';
            const price = priceNode && Array.isArray(priceNode) && priceNode.length > 0 ? priceNode[0].nodeValue?.trim() || null : null;
            return { url, title, price };
        });
    }
    getDetailScraper(doc) {
        const select = xpath_1.default.useNamespaces({ 'html': 'http://www.w3.org/1999/xhtml' });
        const titleNode = select('//h1/text()', doc);
        const priceNode = select('//span[contains(@class, "price")]/text()', doc);
        const odometerNode = select('//li[contains(text(), "Kilometres")]/span/text()', doc);
        const stockNumberNode = select('//li[contains(text(), "Stock")]/span/text()', doc);
        const descriptionNode = select('//div[contains(@class, "vehicle-description")]/p/text()', doc);
        const imageNodes = select('//div[contains(@class, "gallery-item")]/a/@href', doc);
        const title = titleNode && Array.isArray(titleNode) && titleNode.length > 0 ? titleNode[0].nodeValue?.trim() || '' : '';
        const price = priceNode && Array.isArray(priceNode) && priceNode.length > 0 ? priceNode[0].nodeValue?.trim() || null : null;
        const odometer = odometerNode && Array.isArray(odometerNode) && odometerNode.length > 0 ? odometerNode[0].nodeValue?.trim() || null : null;
        const stockNumber = stockNumberNode && Array.isArray(stockNumberNode) && stockNumberNode.length > 0 ? stockNumberNode[0].nodeValue?.trim() || null : null;
        const description = descriptionNode && Array.isArray(descriptionNode) ? descriptionNode.map(node => node.nodeValue).join('\n') : null;
        const images = imageNodes ? imageNodes.map(node => node.nodeValue || '') : [];
        return {
            url: '', // The URL is not available in the detail scraper context, so we leave it empty.
            title,
            price,
            odometer,
            stockNumber,
            images,
            description,
            series: null,
            colour: null,
            transmission: null,
            bodyType: null,
            vin: null,
            registrationPlate: null,
            postcode: null,
        };
    }
}
exports.AutoHouseMotorsStrategy = AutoHouseMotorsStrategy;

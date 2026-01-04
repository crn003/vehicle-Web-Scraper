"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LemansToyotaStrategy = void 0;
const xpath_1 = __importDefault(require("xpath"));
class LemansToyotaStrategy {
    getSearchScraper(doc) {
        const select = xpath_1.default.useNamespaces({ 'html': 'http://www.w3.org/1999/xhtml' });
        const nodes = select('//noscript/ul/li/a', doc);
        if (!nodes || nodes.length === 0) {
            //The data is loaded by javascript, we need to find another way
            const vehicleNodes = select('//div[contains(@class, "inventory-list-item")]', doc);
            if (!vehicleNodes || vehicleNodes.length === 0) {
                return [];
            }
            return vehicleNodes.map((node) => {
                const urlNode = select('.//a/@href', node);
                const titleNode = select('.//h3/a/text()', node);
                const priceNode = select('.//div[contains(@class, "price")]/span/text()', node);
                const url = urlNode && Array.isArray(urlNode) && urlNode.length > 0 ? urlNode[0].nodeValue || '' : '';
                const title = titleNode && Array.isArray(titleNode) && titleNode.length > 0 ? titleNode[0].nodeValue?.trim() || '' : '';
                const price = priceNode && Array.isArray(priceNode) && priceNode.length > 0 ? priceNode[0].nodeValue?.trim() || null : null;
                return { url, title, price };
            });
        }
        return nodes.map((node) => {
            const url = node.getAttribute('href') || '';
            const title = node.textContent?.trim() || '';
            return { url, title, price: null };
        });
    }
    getDetailScraper(doc) {
        const select = xpath_1.default.useNamespaces({ 'html': 'http://www.w3.org/1999/xhtml' });
        const titleNode = select('//h1/text()', doc);
        const priceNode = select("//dt[contains(text(), 'Price')]/following-sibling::dd[1]/text()[1]", doc);
        const odometerNode = select("//dt[contains(text(), 'Kilometres')]/following-sibling::dd[1]/text()[1]", doc);
        const stockNumberNode = select("//dt[contains(text(), 'Stock Number')]/following-sibling::dd[1]/text()[1]", doc);
        const imageNode = select("//div[contains(@class, 'gallery-carousel-featured')]//picture/img/@src", doc);
        const title = titleNode && Array.isArray(titleNode) && titleNode.length > 0 ? titleNode[0].nodeValue?.trim() || '' : '';
        const price = priceNode && Array.isArray(priceNode) && priceNode.length > 0 ? priceNode[0].nodeValue?.trim() || null : null;
        const odometer = odometerNode && Array.isArray(odometerNode) && odometerNode.length > 0 ? odometerNode[0].nodeValue?.trim() || null : null;
        const stockNumber = stockNumberNode && Array.isArray(stockNumberNode) && stockNumberNode.length > 0 ? stockNumberNode[0].nodeValue?.trim() || null : null;
        const imageUrl = imageNode && Array.isArray(imageNode) && imageNode.length > 0 ? imageNode[0].nodeValue || null : null;
        const seriesNode = select("//dt[contains(text(), 'Series')]/following-sibling::dd[1]/text()[1]", doc);
        const colourNode = select("//dt[contains(text(), 'Colour')]/following-sibling::dd[1]/text()[1]", doc);
        const transmissionNode = select("//dt[contains(text(), 'Transmission')]/following-sibling::dd[1]/text()[1]", doc);
        const bodyTypeNode = select("//dt[contains(text(), 'Body Type')]/following-sibling::dd[1]/text()[1]", doc);
        const vinNode = select("//dt[contains(text(), 'VIN')]/following-sibling::dd[1]/text()[1]", doc);
        const registrationPlateNode = select("//dt[contains(text(), 'Registration Plate')]/following-sibling::dd[1]/text()[1]", doc);
        const postcodeNode = select("//dt[contains(text(), 'Postcode')]/following-sibling::dd[1]/text()[1]", doc);
        const carNode = select("//dt[contains(text(), 'Car')]/following-sibling::dd[1]/text()[1]", doc);
        const series = seriesNode && Array.isArray(seriesNode) && seriesNode.length > 0 ? seriesNode[0].nodeValue?.trim() || null : null;
        const colour = colourNode && Array.isArray(colourNode) && colourNode.length > 0 ? colourNode[0].nodeValue?.trim() || null : null;
        const transmission = transmissionNode && Array.isArray(transmissionNode) && transmissionNode.length > 0 ? transmissionNode[0].nodeValue?.trim() || null : null;
        const bodyType = bodyTypeNode && Array.isArray(bodyTypeNode) && bodyTypeNode.length > 0 ? bodyTypeNode[0].nodeValue?.trim() || null : null;
        const vin = vinNode && Array.isArray(vinNode) && vinNode.length > 0 ? vinNode[0].nodeValue?.trim() || null : null;
        const registrationPlate = registrationPlateNode && Array.isArray(registrationPlateNode) && registrationPlateNode.length > 0 ? registrationPlateNode[0].nodeValue?.trim() || null : null;
        const postcode = postcodeNode && Array.isArray(postcodeNode) && postcodeNode.length > 0 ? postcodeNode[0].nodeValue?.trim() || null : null;
        const carTitle = carNode && Array.isArray(carNode) && carNode.length > 0 ? carNode[0].nodeValue?.trim() || '' : '';
        return {
            url: '',
            title: carTitle || title,
            price,
            odometer,
            stockNumber,
            images: imageUrl ? [imageUrl] : [],
            description: null,
            series,
            colour,
            transmission,
            bodyType,
            vin,
            registrationPlate,
            postcode,
        };
    }
}
exports.LemansToyotaStrategy = LemansToyotaStrategy;

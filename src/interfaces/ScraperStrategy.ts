import { VehicleSummary, VehicleDetails } from '../models/types';

export interface ScraperStrategy {
    getSearchScraper(doc: Document): VehicleSummary[];
    getDetailScraper(doc: Document): VehicleDetails;
}
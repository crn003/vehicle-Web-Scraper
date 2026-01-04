import { ScraperStrategy } from '../interfaces/ScraperStrategy';
import { AutoHouseMotorsStrategy } from '../strategies/AutoHouseMotorsStrategy';
import { MotorsVibesStrategy } from '../strategies/MotorsVibesStrategy';
import { PeterKittleToyotaStrategy } from '../strategies/PeterKittleToyotaStrategy';
import { LemansToyotaStrategy } from '../strategies/LemansToyotaStrategy';

export class StrategyFactory {
    public static create(url: string): ScraperStrategy {
        if (url.includes('autohousemotors.com.au')) {
            return new AutoHouseMotorsStrategy();
        }

        if (url.includes('motorsvibes.com')) {
            return new MotorsVibesStrategy();
        }

        if (url.includes('peterkittletoyota.com.au')) {
            return new PeterKittleToyotaStrategy();
        }

        if (url.includes('lemanstoyota.com.au')) {
            return new LemansToyotaStrategy();
        }

        throw new Error(`No strategy found for URL: ${url}`);
    }
}
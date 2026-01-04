"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StrategyFactory = void 0;
const AutoHouseMotorsStrategy_1 = require("../strategies/AutoHouseMotorsStrategy");
const MotorsVibesStrategy_1 = require("../strategies/MotorsVibesStrategy");
const PeterKittleToyotaStrategy_1 = require("../strategies/PeterKittleToyotaStrategy");
const LemansToyotaStrategy_1 = require("../strategies/LemansToyotaStrategy");
class StrategyFactory {
    static create(url) {
        if (url.includes('autohousemotors.com.au')) {
            return new AutoHouseMotorsStrategy_1.AutoHouseMotorsStrategy();
        }
        if (url.includes('motorsvibes.com')) {
            return new MotorsVibesStrategy_1.MotorsVibesStrategy();
        }
        if (url.includes('peterkittletoyota.com.au')) {
            return new PeterKittleToyotaStrategy_1.PeterKittleToyotaStrategy();
        }
        if (url.includes('lemanstoyota.com.au')) {
            return new LemansToyotaStrategy_1.LemansToyotaStrategy();
        }
        throw new Error(`No strategy found for URL: ${url}`);
    }
}
exports.StrategyFactory = StrategyFactory;

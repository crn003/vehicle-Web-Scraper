import { ScraperEngine } from './core/ScraperEngine';
import { StrategyFactory } from './core/StrategyFactory';

async function main() {
    const args = process.argv.slice(2);
    if (args.length !== 2) {
        console.error('Usage: npm start -- <search|detail> <url>');
        process.exit(1);
    }

    const [mode, url] = args;

    try {
        const strategy = StrategyFactory.create(url);
        const engine = new ScraperEngine(strategy);

        if (mode === 'search') {
            const results = await engine.scrapeSearch(url);
            console.log(JSON.stringify(results, null, 2));
        } else if (mode === 'detail') {
            const result = await engine.scrapeDetail(url);
            console.log(JSON.stringify(result, null, 2));
        } else {
            console.error(`Invalid mode: ${mode}. Use 'search' or 'detail'.`);
            process.exit(1);
        }
    } catch (error) {
        if (error instanceof Error) {
            console.error(error.message);
        } else {
            console.error('An unknown error occurred.');
        }
        process.exit(1);
    }
}

main();
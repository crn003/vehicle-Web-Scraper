# System Patterns: Node.js Web Scraper

## Architecture Overview
The system will be designed with a modular, strategy-based architecture. Each supported dealership website will have its own "scraper configuration" or "strategy" that defines the specific XPaths and logic required to extract data from it.

## Key Components
- **`ScraperEngine`**: The core component responsible for fetching the HTML content of a URL and orchestrating the scraping process.
- **`ScraperStrategy`**: An interface or abstract class that defines the contract for all website-specific scrapers. Each implementation will contain the XPaths for a particular site.
- **`SearchScraper`**: A module that uses a `ScraperStrategy` to extract vehicle summary data from a search results page.
- **`DetailScraper`**: A module that uses a `ScraperStrategy` to extract detailed vehicle data from a vehicle detail page.
- **`DataModels`**: A set of TypeScript interfaces (`VehicleSummary`, `VehicleDetails`) that define the structure of the scraped data, ensuring type safety.

## Design Patterns
- **Strategy Pattern**: This pattern will be used to switch between different scraper configurations for different websites. The `ScraperEngine` will be configured with a specific `ScraperStrategy` to handle a given site.
- **Factory Pattern (Optional)**: A factory could be used to create the appropriate `ScraperStrategy` instance based on a given URL or site identifier.

## Data Flow
1. The main application entry point will receive a URL and a mode (`search` or `detail`).
2. It will identify the correct `ScraperStrategy` for the target website.
3. It will instantiate the `ScraperEngine` with the chosen strategy.
4. The engine will fetch the HTML, and the strategy will provide the XPaths to extract the data.
5. The extracted data will be mapped to the corresponding TypeScript data models.
6. The final structured data will be returned as the output.
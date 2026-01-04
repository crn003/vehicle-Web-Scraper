# Project Creation Steps: Car Scraper

This document provides a step-by-step guide on how the Car Scraper project was developed.

## Step 1: Project Initialization

1.  **Initialize npm**: The project was started by creating a `package.json` file.
    ```bash
    npm init -y
    ```

2.  **Create Directory Structure**: A `src` directory was created to hold all the TypeScript source code.
    ```bash
    mkdir src
    ```

## Step 2: TypeScript and Dependencies Setup

1.  **Install TypeScript**: TypeScript and the necessary type definitions for Node.js were installed as development dependencies.
    ```bash
    npm install typescript @types/node --save-dev
    ```

2.  **Configure TypeScript**: A `tsconfig.json` file was created in the root directory to configure the compiler.
    ```json
    {
      "compilerOptions": {
        "target": "ES6",
        "module": "commonjs",
        "outDir": "./dist",
        "strict": true,
        "esModuleInterop": true
      },
      "include": ["src/**/*.ts"]
    }
    ```

3.  **Install Core Dependencies**: The required libraries for DOM parsing and XPath queries were installed.
    ```bash
    npm install @xmldom/xmldom xpath
    ```

## Step 3: Core Architecture

The project is built on a modular, strategy-based architecture.

1.  **Data Models (`src/models/types.ts`)**: TypeScript interfaces were defined to ensure type safety for the scraped data.
    - `VehicleSummary`: For data from search result pages.
    - `VehicleDetails`: For data from vehicle detail pages.
    - `Vehicle`: A consolidated interface for the final data structure.

2.  **Scraper Strategy Interface (`src/interfaces/ScraperStrategy.ts`)**: An interface was created to define the contract for all website-specific scrapers.
    ```typescript
    export interface ScraperStrategy {
        getSearchScraper(doc: Document): VehicleSummary[];
        getDetailScraper(doc: Document): VehicleDetails;
    }
    ```

3.  **Scraper Engine (`src/core/ScraperEngine.ts`)**: The engine handles the core logic of fetching HTML content and using a strategy to parse it. It is decoupled from any specific website.

4.  **Strategy Factory (`src/core/StrategyFactory.ts`)**: A factory was implemented to select the appropriate `ScraperStrategy` based on the URL of the website being scraped.

## Step 4: Implementing Scraper Strategies

For each target website, a new strategy class was created in the `src/strategies/` directory.

-   `PeterKittleToyotaStrategy.ts`
-   `LemansToyotaStrategy.ts`
-   `AutoHouseMotorsStrategy.ts`
-   `MotorsVibesStrategy.ts`

Each strategy implements the `ScraperStrategy` interface, providing specific XPath queries to extract data from its designated website's HTML structure.

## Step 5: Creating the Web Server

A simple Node.js HTTP server was created in `src/server.ts` to serve the scraped data.

1.  **Scraping Logic**: The server uses the `ScraperEngine` and `StrategyFactory` to orchestrate the scraping of all configured websites.

2.  **HTML Generation**: The server dynamically generates an HTML page to display the scraped data in a table. This includes:
    - A search bar for filtering results.
    - A paginated view of the data.
    - CSS for styling the page.

## Step 6: NPM Scripts

Finally, scripts were added to `package.json` to make it easy to run the application.

```json
"scripts": {
  "start": "tsc && node dist/index.js",
  "serve": "tsc && node dist/server.js"
}
```

-   The `serve` script compiles the TypeScript code and starts the web server.
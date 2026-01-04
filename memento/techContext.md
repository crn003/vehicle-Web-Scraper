# Technical Context: Node.js Web Scraper

## Core Technologies
- **Runtime**: Node.js
- **Language**: TypeScript
- **DOM Parsing**: `@xmldom/xmldom` for creating a DOM structure from HTML.
- **XPath Evaluation**: `xpath` for querying the DOM.

## Development Setup
- **Package Manager**: `npm` will be used for managing dependencies.
- **TypeScript Configuration**: A `tsconfig.json` file will be configured to define the compiler options, including output directory and module system.
- **Project Structure**: The code will be organized into a `src` directory, with clear separation between scraping logic, data structures, and utilities.

## Technical Constraints
- The solution must not use any other parsing libraries like Cheerio or Puppeteer. The use of `@xmldom/xmldom` and `xpath` is a firm requirement.
- The implementation must be robust enough to handle potential variations in website HTML structure, although initial development will target specific websites.
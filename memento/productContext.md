# Product Context: Node.js Web Scraper

## Problem Statement
The primary challenge is to programmatically and reliably extract structured vehicle data from various car dealership websites, each with its own unique HTML structure. Manual data collection is inefficient, error-prone, and not scalable.

## Functional Goals
- The scraper must operate in two distinct modes:
  1. **Search Mode**: To discover all vehicles listed on a search results page.
  2. **Detail Mode**: To gather in-depth information for a single vehicle.
- The extracted data must be accurate and well-structured.

## User Experience (Developer)
- The tool should be simple to configure for a new dealership website.
- Execution should be straightforward via CLI commands.
- The separation between search and detail scraping logic should be clear and maintainable.
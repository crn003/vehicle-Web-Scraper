# Node.js Web Scraper

This project contains a web scraper built with Node.js and TypeScript to extract vehicle data from car dealership websites.

## Technical Stack
- **Node.js**
- **TypeScript**
- **@xmldom/xmldom**
- **xpath**

## Setup
1. Clone the repository.
2. Install the dependencies:
   ```bash
   npm install
   ```

## Execution

To run the application, start the web server using the following command:

```bash
npm run serve
```

This will compile the TypeScript code, start the server, and make the scraped data available at [http://localhost:3004](http://localhost:3004). The server will automatically scrape the data from all supported websites upon starting.

## Supported Websites
- autohousemotors.com.au
- motorsvibes.com
- peterkittletoyota.com.au
- lemanstoyota.com.au
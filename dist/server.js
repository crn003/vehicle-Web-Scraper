"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const http = __importStar(require("http"));
const ScraperEngine_1 = require("./core/ScraperEngine");
const StrategyFactory_1 = require("./core/StrategyFactory");
// Configuration for the scraper sources
const scraperSources = [
    { name: 'Peter Kittle Toyota', baseUrl: 'https://parahillswest.peterkittletoyota.com.au' },
    { name: 'Lemans Toyota', baseUrl: 'https://deerpark.lemanstoyota.com.au' }
];
/**
 * Scrapes a single source for vehicle data.
 * @param source The source to scrape.
 * @returns A promise that resolves to an array of scraped vehicle data.
 */
async function scrapeSource(source) {
    const searchUrl = `${source.baseUrl}/used-cars/`;
    const strategy = StrategyFactory_1.StrategyFactory.create(searchUrl);
    const engine = new ScraperEngine_1.ScraperEngine(strategy);
    const searchResults = await engine.scrapeSearch(searchUrl);
    const vehicleData = [];
    for (const item of searchResults) {
        const detailUrl = `${source.baseUrl}${item.url}`;
        try {
            const detailInfo = await engine.scrapeDetail(detailUrl);
            vehicleData.push({
                ...item,
                title: detailInfo.title,
                price: detailInfo.price,
                stockNumber: detailInfo.stockNumber,
                odometer: detailInfo.odometer,
                imageUrl: detailInfo.images.length > 0 ? detailInfo.images[0] : null,
                source: source.name,
                baseUrl: source.baseUrl,
                series: detailInfo.series,
                colour: detailInfo.colour,
                registrationPlate: detailInfo.registrationPlate,
                postcode: detailInfo.postcode,
            });
        }
        catch (error) {
            console.error(`Error scraping detail for ${detailUrl}:`, error);
        }
    }
    return vehicleData;
}
/**
 * Scrapes all configured sources in parallel.
 * @returns A promise that resolves to an array of all scraped vehicle data.
 */
async function scrapeAllSources() {
    const allResults = await Promise.all(scraperSources.map(source => scrapeSource(source).catch(error => {
        console.error(`Error scraping source ${source.name}:`, error);
        return []; // Return an empty array on error to not fail the entire process
    })));
    return allResults.flat();
}
/**
 * Generates the HTML response to display the scraped data.
 * @param allResults The array of scraped vehicle data.
 * @returns The complete HTML string for the response.
 */
function generateHtmlResponse(allResults) {
    let tableRows = '';
    for (const item of allResults) {
        tableRows += `
            <tr>
                <td>${item.title}</td>
                <td><a href="${item.baseUrl}${item.url}" target="_blank">Click Me</a></td>
                <td><img src="${item.baseUrl}${item.imageUrl}" alt="${item.title}" width="100" /></td>
                <td>${item.price || 'N/A'}</td>
                <td>${item.stockNumber || 'N/A'}</td>
                <td>${item.odometer || 'N/A'}</td>
                <td>${item.source}</td>
                <td>${item.series || 'N/A'}</td>
                <td>${item.colour || 'N/A'}</td>
                <td>${item.registrationPlate || 'N/A'}</td>
                <td>${item.postcode || 'N/A'}</td>
            </tr>
        `;
    }
    return `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Scraped Car Data</title>
            <style>
                body { font-family: sans-serif; }
                table { border-collapse: collapse; width: 100%; }
                th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                th { background-color: #f2f2f2; }
                #searchInput { margin-bottom: 10px; padding: 8px; width: 300px; }
                .search-container { text-align: right; }
                .pagination { margin-top: 10px; text-align: right; }
                .pagination button { padding: 5px 10px; margin-right: 5px; cursor: pointer; }
                .pagination button.active { background-color: #ddd; }
            </style>
        </head>
        <body>
            <h1>Scraped Vehicle Data</h1>
            <div class="search-container">
                <input type="text" id="searchInput" onkeyup="filterTable()" placeholder="Search for vehicles...">
            </div>
            <table id="carTable">
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>URL</th>
                        <th>Image</th>
                        <th>Price</th>
                        <th>Stock Number</th>
                        <th>Kilometers</th>
                        <th>Source</th>
                        <th>Series</th>
                        <th>Colour</th>
                        <th>Registration Plate</th>
                        <th>Postcode</th>
                    </tr>
                </thead>
                <tbody>
                    ${tableRows}
                </tbody>
            </table>
            <div id="pagination" class="pagination"></div>

            <script>
                const recordsPerPage = 10;
                const table = document.getElementById('carTable');
                const tbody = table.getElementsByTagName('tbody')[0];
                const rows = Array.from(tbody.getElementsByTagName('tr'));
                const pagination = document.getElementById('pagination');
                let currentPage = 1;

                function displayPage(page, filteredRows) {
                    currentPage = page;
                    tbody.innerHTML = '';
                    const start = (page - 1) * recordsPerPage;
                    const end = start + recordsPerPage;
                    const paginatedItems = filteredRows.slice(start, end);

                    for (const item of paginatedItems) {
                        tbody.appendChild(item);
                    }
                }

                function setupPagination(filteredRows) {
                    pagination.innerHTML = '';
                    const pageCount = Math.ceil(filteredRows.length / recordsPerPage);
                    if (pageCount <= 1) return;

                    const prevButton = document.createElement('button');
                    prevButton.innerHTML = '&laquo; Previous';
                    prevButton.addEventListener('click', () => {
                        if (currentPage > 1) {
                            displayPage(currentPage - 1, filteredRows);
                            updatePaginationButtons(pageCount);
                        }
                    });
                    pagination.appendChild(prevButton);

                    for (let i = 1; i <= pageCount; i++) {
                        const btn = document.createElement('button');
                        btn.innerText = i;
                        btn.addEventListener('click', () => {
                            displayPage(i, filteredRows);
                            updatePaginationButtons(pageCount);
                        });
                        pagination.appendChild(btn);
                    }

                    const nextButton = document.createElement('button');
                    nextButton.innerHTML = 'Next &raquo;';
                    nextButton.addEventListener('click', () => {
                        if (currentPage < pageCount) {
                            displayPage(currentPage + 1, filteredRows);
                            updatePaginationButtons(pageCount);
                        }
                    });
                    pagination.appendChild(nextButton);

                    updatePaginationButtons(pageCount);
                }

                function updatePaginationButtons(pageCount) {
                    const buttons = pagination.getElementsByTagName('button');
                    const prevButton = buttons[0];
                    const nextButton = buttons[buttons.length - 1];

                    for (let i = 1; i < buttons.length - 1; i++) {
                        if (parseInt(buttons[i].innerText) === currentPage) {
                            buttons[i].classList.add('active');
                        } else {
                            buttons[i].classList.remove('active');
                        }
                    }

                    prevButton.disabled = currentPage === 1;
                    nextButton.disabled = currentPage === pageCount;
                }
                
                function filterTable() {
                    const filter = document.getElementById('searchInput').value.toUpperCase();
                    const filteredRows = rows.filter(row => {
                        const cells = row.getElementsByTagName('td');
                        for (let i = 0; i < cells.length; i++) {
                            if (cells[i].textContent.toUpperCase().indexOf(filter) > -1) {
                                return true;
                            }
                        }
                        return false;
                    });
                    
                    setupPagination(filteredRows);
                    displayPage(1, filteredRows);
                }

                filterTable();
            </script>
        </body>
        </html>
    `;
}
/**
 * Main HTTP server request handler.
 */
const server = http.createServer(async (req, res) => {
    try {
        const allResults = await scrapeAllSources();
        const html = generateHtmlResponse(allResults);
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(html);
    }
    catch (error) {
        res.writeHead(500, { 'Content-Type': 'text/html' });
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
        res.end(`<h1>Error</h1><p>${errorMessage}</p>`);
    }
});
const PORT = 3004;
server.listen(PORT, () => {
    console.log(`Server is running. Open http://localhost:${PORT} in your browser to see the results.`);
});

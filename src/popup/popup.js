
document.addEventListener('DOMContentLoaded', function () {
    const refreshButton = document.getElementById('refresh');
    const contentDiv = document.getElementById('content');

    refreshButton?.addEventListener('click', function () {
        // Fetch and display the latest stock data
        fetchStockData();
    });

    // Initial fetch of stock data
    fetchStockData();

    function fetchStockData() {
        // Clear existing content
        if (!contentDiv) {
            return;
        }
        contentDiv.innerHTML = '';

        // Fetch stock data from background script
        chrome.runtime.sendMessage({ type: 'GET_STOCK_DATA' }, function (response) {
            if (response.success) {
                displayStockData(response.data);
            } else {
                contentDiv.innerHTML = `<p>Error: ${response.error.message}</p>`;
            }
        });
    }

    function displayStockData(data) {
        // Display stock data in the popup
        data.forEach(stock => {
            const stockDiv = document.createElement('div');
            stockDiv.className = 'stock';
            stockDiv.innerHTML = `
                <h2>${stock.ticker}</h2>
                <p>Company: ${stock.companyName}</p>
                <p>Price: $${stock.price.current}</p>
                <p>Change: ${stock.price.change} (${stock.price.changePercent}%)</p>
            `;
            contentDiv?.appendChild(stockDiv);
        });
    }
});
// ==UserScript==
// @name         Auto-Paste Phone Number and Search
// @namespace    http://tampermonkey.net/
// @version      1.1
// @description  Extracts 'phoneNumber' from the URL query, pastes it into the 'searchText' field, and initiates the search.
// @author       Raj - Gorkhari
// @match        https://en3rgysolutions.simprosuite.com/staff/customers.php*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function() {
    'use strict';
    const urlParams = new URLSearchParams(window.location.search);
    const phoneNumber = urlParams.get('phoneNumber');
    if (phoneNumber) {
        setTimeout(function() {
            const searchInput = document.getElementById('searchText');
            const searchButton = document.querySelector('button.search');

            if (searchInput && searchButton) {
                searchInput.value = phoneNumber;
                searchInput.dispatchEvent(new Event('input', { bubbles: true }));
                searchInput.dispatchEvent(new Event('change', { bubbles: true }));

                console.log(`Pasted phone number: ${phoneNumber}`);
                searchButton.click();
                const cleanUrl = window.location.origin + window.location.pathname;
                history.replaceState(null, '', cleanUrl);

            } else {
                console.error("Error: Search elements not found. Check 'searchText' ID and 'button.search' selector.");
            }
        }, 500);

    } else {

    }
})();

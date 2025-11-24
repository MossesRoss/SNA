/**
 * TITLE: Script ID Harvester (Universal Header Fix)
 * CONTEXT: Run this on any Field List page.
 * FIX: Targets 'tr.uir-list-headerrow' seen in your screenshot.
 */
(function() {
    // --- CONFIGURATION ---
    var SEARCH_STRING = 'mcb'; 
    var HEADER_NAME   = 'ID';  
    // ---------------------

    function findTableByHeader(doc) {
        var allHeaders = doc.querySelectorAll('td.listheader, th.listheader, div.listheader, td.listheadertextb');
        for (var i = 0; i < allHeaders.length; i++) {
            var txt = allHeaders[i].innerText.trim();
            if (txt === HEADER_NAME || txt.indexOf(HEADER_NAME + ' ') === 0 || allHeaders[i].getAttribute('data-label') === HEADER_NAME) {
                return allHeaders[i].closest('table');
            }
        }
        // Frame diving
        if (doc.defaultView && doc.defaultView.frames) {
            for (var j = 0; j < doc.defaultView.frames.length; j++) {
                try {
                    var frameDoc = doc.defaultView.frames[j].document;
                    var found = findTableByHeader(frameDoc);
                    if (found) return found;
                } catch(e) {}
            }
        }
        return null;
    }

    console.log('>>> SEARCHING: Hunting for table...');
    var table = findTableByHeader(document);

    if (!table) {
        console.error('>>> ERROR: Could not find the table.');
        return;
    }

    // 1. Find the Column Index (UPDATED SELECTOR)
    // checking both common NetSuite header row classes
    var headerRow = table.querySelector('tr.uir-list-headerrow, tr.uir-list-header-tr');
    var idColumnIndex = -1;

    if (headerRow) {
        var cells = headerRow.children;
        for (var c = 0; c < cells.length; c++) {
            var cell = cells[c];
            var txt = cell.innerText.trim();
            var label = cell.getAttribute('data-label');
            
            // Match data-label OR text
            if (label === HEADER_NAME || txt === HEADER_NAME || txt.indexOf(HEADER_NAME + String.fromCharCode(160)) === 0 || txt.indexOf(HEADER_NAME + ' ') === 0) {
                idColumnIndex = c;
                console.log('>>> LOCKED ON: "' + HEADER_NAME + '" column index is ' + idColumnIndex);
                break;
            }
        }
    } else {
         console.error('>>> ERROR: Found table but could not find header row (checked .uir-list-headerrow and .uir-list-header-tr)');
         return;
    }

    if (idColumnIndex === -1) {
        console.error('>>> ERROR: Found table but could not identify column index for "' + HEADER_NAME + '".');
        return;
    }

    // 2. Scan the specific column
    var foundKeys = [];
    var rows = table.querySelectorAll('tr.uir-list-row-tr');
    console.log('>>> Scanning ' + rows.length + ' rows...');

    rows.forEach(function(row) {
        var cells = row.children;
        if (cells[idColumnIndex]) {
            var cellText = cells[idColumnIndex].innerText.trim();
            if (cellText.toLowerCase().indexOf(SEARCH_STRING.toLowerCase()) !== -1) {
                var token = cellText.split(/\s+/)[0]; 
                if (token.length > 3) foundKeys.push(token);
            }
        }
    });

    foundKeys = [...new Set(foundKeys)];

    if (foundKeys.length > 0) {
        var output = JSON.stringify(foundKeys);
        console.log('>>> SUCCESS: Found ' + foundKeys.length + ' keys.');
        console.log('>>> COPY THIS:');
        console.log(output);
        try { copy(output); console.log('>>> (Auto-copied)'); } catch (e) {}
    } else {
        console.warn('>>> FAIL: No IDs found containing "' + SEARCH_STRING + '".');
    }
})();

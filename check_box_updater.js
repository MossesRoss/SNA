/**
 * TITLE: Bundle Builder Executor
 * DESCRIPTION: Matches the provided Script IDs against the checkbox names and selects them.
 */

(function() {
    // ---------------------------------------------------------
    // 1. YOUR TARGET KEYS (PRE-LOADED)
    // ---------------------------------------------------------
    var MANUAL_KEYS = ["custrecord_cts_location_telephone","custrecord_cts_location_trn","custrecord_cts_sub_website"];

    // ---------------------------------------------------------
    // 2. ACTION: 'CHECK' or 'UNCHECK'
    // ---------------------------------------------------------
    var ACTION = 'CHECK'; 
    // ---------------------------------------------------------

    console.log('>>> STARTING: ' + ACTION + 'ING ' + MANUAL_KEYS.length + ' keys...');
    
    // Normalize keys to Uppercase for reliable matching against NetSuite's HTML
    var targetKeysUpper = MANUAL_KEYS.map(function(k) { return k.toUpperCase().trim(); });
    
    var checkboxes = document.querySelectorAll('input[type="checkbox"]');
    var count = 0;

    for (var j = 0; j < checkboxes.length; j++) {
        var box = checkboxes[j];
        // NetSuite puts the ID in the 'name' attribute, often capitalized
        var name = box.name ? box.name.toUpperCase() : '';
        
        if (!name) continue;

        for (var k = 0; k < targetKeysUpper.length; k++) {
            // If the checkbox name contains our key (e.g., "chkbox_..._CUSTENTITY_CTS_...")
            if (name.indexOf(targetKeysUpper[k]) !== -1) {
                
                if (ACTION === 'CHECK') {
                    if (!box.checked) {
                        box.click(); // Use click() to trigger NetSuite's internal state updates
                        count++;
                        console.log('>>> Checked: ' + targetKeysUpper[k]);
                    }
                } else if (ACTION === 'UNCHECK') {
                    if (box.checked) {
                        box.click();
                        count++;
                        console.log('>>> Unchecked: ' + targetKeysUpper[k]);
                    }
                }
                break; // Move to next checkbox once matched
            }
        }
    }

    console.log('>>> COMPLETE: ' + count + ' boxes updated.');
})();

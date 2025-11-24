// Default configuration.
const DEFAULT_TARGETS = [
    "UPDATEDEPLOYMENTS",
    "SHOWONFORMS",
    "UPDATEUSERS"
];

/**
 * Enforces preferences on NetSuite Bundle Builder dropdowns.
 * Usage: 
 * 1. ApplyBundlePreferences() -> Uses defaults.
 * 2. ApplyBundlePreferences(["MY_VALUE", "OTHER_VALUE"]) -> Uses your specific list.
 */
function ApplyBundlePreferences(customTargets = null) {
    let updates = 0;
    // Use custom targets if provided, otherwise fall back to defaults
    const targets = customTargets || DEFAULT_TARGETS;

    const dropdowns = document.querySelectorAll('select[name^="instpref_"]:not(:disabled)');

    dropdowns.forEach(select => {
        const target = targets.find(val => select.querySelector(`option[value="${val}"]`));

        if (target && select.value !== target) {
            select.value = target;
            select.dispatchEvent(new Event('change', { bubbles: true }));
            updates++;
        }
    });

    if (updates > 0) {
        console.log(`⚡ Executed: ${updates} preferences enforced using [${targets.join(", ")}].`);
    } else {
        console.log("✓ No action required. All targets matched.");
    }
}

console.log("fn: ApplyBundlePreferences(optionalList) ready.");

// Select Billing Toggle

const billingToggle =
    document.getElementById("billing-toggle");


// Select All Price Elements

const amounts =
    document.querySelectorAll(".amount");


// Select All Billing Period Elements

const periods =
    document.querySelectorAll(".period");


// Add Event Listener

billingToggle.addEventListener("change", function() {

    // Check Billing Type

    const isYearly = billingToggle.checked;


    // Update Every Pricing Card

    amounts.forEach(function(amount) {

        if (isYearly) {

            amount.textContent =
                Number(amount.dataset.yearly).toLocaleString("en-IN");

        } else {

            amount.textContent =
                Number(amount.dataset.monthly).toLocaleString("en-IN");

        }

    });


    // Update Billing Period

    periods.forEach(function(period) {

        if (isYearly) {

            period.textContent = "/year";

        } else {

            period.textContent = "/month";

        }

    });

});

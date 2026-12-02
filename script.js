// ===============================
// CARBON CALCULATOR
// ===============================

function calculateCarbon() {

    const travel = Number(document.getElementById("travel").value) || 0;
    const electricity = Number(document.getElementById("electricity").value) || 0;
    const flights = Number(document.getElementById("flights").value) || 0;

    // Approximate emission factors
    const travelEmission = travel * 0.12;
    const electricityEmission = electricity * 0.70;
    const flightEmission = flights * 250;

    const total =
        travelEmission +
        electricityEmission +
        flightEmission;

    const result = document.getElementById("carbonResult");

    result.innerHTML =
        "Estimated annual carbon footprint: " +
        total.toFixed(2) +
        " kg CO₂e";

    // Scroll to result
    document.getElementById("result").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


// ===============================
// CONTACT FORM
// ===============================


    function submitForm(event) {

        event.preventDefault();
    
        alert("Thank you for contacting CarbonX!");
    }
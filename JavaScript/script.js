function calc() {

    let engineSelect = document.getElementById("EngineType");

    let CLInput = document.getElementById("CL");
    let rpmInput = document.getElementById("rpm");
    let FuelInput = document.getElementById("Fuel");

    let tempInput = document.getElementById("temp");
    let vibInput = document.getElementById("vib");

    let lifeStatus = document.getElementById("lifeStatus");

    let engine = engineSelect.value;

    

    // 🚨 check engine
    if (engine === "" || vibInput.value === "" || tempInput.value === "") {
        alert("Input Error");
        return;
    }

    // ⚙️ engine data
    if (engine === "flex") {
        CLInput.value = 9;
        rpmInput.value = 1000;
        FuelInput.value = "Diesel";
    }

    else if (engine === "RTA") {
        CLInput.value = 14;
        rpmInput.value = 102;
        FuelInput.value = "Diesel";
    }

    // 🔢 values
    let temp = Number(tempInput.value);
    let vib = Number(vibInput.value);

    if (isNaN(temp) || isNaN(vib)) {
        lifeStatus.innerText = "Remaining Life: Invalid input";
        return;
    }

    // 🔥 life calculation (simple model)
    let remainingHours = 100 - ((temp / 1500) * 40 + (vib / 10) * 60);

    if (remainingHours < 0) remainingHours = 0;

    lifeStatus.innerText = "Remaining Life: " + remainingHours.toFixed(1) + " %";
}

function RandomNumber()
{
    document.getElementById("temp").value = (Math.random() * 1200).toFixed(0);
    document.getElementById("vib").value = (Math.random() * 12).toFixed(0);
}
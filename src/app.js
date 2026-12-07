const btnCalculate = document.getElementById("btnCalculate");
const btnReset = document.getElementById("btnReset");

btnCalculate.addEventListener("click", tipCalculator);

btnReset.addEventListener("click", reset);

function tipCalculator() {
    const billAmt = document.getElementById("billAmt");
    const service = document.getElementById("service");
    const peopleAmt = document.getElementById("peopleAmt");

    let getError = false;

    document.querySelectorAll(".help")
        .forEach((element) => element.classList.add("hidden"));

    // Validar Campos
    if (billAmt.value == "" || billAmt.value == "0") {
        document.querySelector("#billAmt + span").classList.remove("hidden");
        getError = true;
    }

    if (service.value == "" || service.value == "0") {
        document.querySelector("#service + span").classList.remove("hidden");
        getError = true;
    }

    if (peopleAmt.value == "" || peopleAmt.value == "0") {
        document.querySelector("#peopleAmt + span").classList.remove("hidden");
        getError = true;
    }

    if (getError) {
        return;
    }
    // Calculo
    let tipTotal = billAmt.value * service.value;
    let tip = tipTotal / peopleAmt.value;

    document.getElementById("tipAmount").innerHTML = tipTotal.toFixed(2);
    document.getElementById("tip").innerHTML = tip.toFixed(2);
}

function reset() {
    document.querySelectorAll(".help")
        .forEach((element) => element.classList.add("hidden"));

    document.getElementById("billAmt").value = "";
    document.getElementById("service").value = "0";
    document.getElementById("peopleAmt").value = "";
    document.getElementById("tipAmount").innerHTML = "0";
    document.getElementById("tip").innerHTML = "0";
}
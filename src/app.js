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
    const currencyFormatter = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
    const billValue = Number(
        billAmt.value.trim().replace("R$", "").replace(/\./g, "").replace(",", ".")
    );
    const peopleValue = Number(peopleAmt.value);
    let tipTotal = billValue * service.value;
    let tip = tipTotal / peopleValue;

    document.getElementById("tipAmount").textContent = currencyFormatter.format(tipTotal);
    document.getElementById("tip").textContent = currencyFormatter.format(tip);
}

function reset() {
    document.querySelectorAll(".help")
        .forEach((element) => element.classList.add("hidden"));

    document.getElementById("billAmt").value = "";
    document.getElementById("service").value = "0";
    document.getElementById("peopleAmt").value = "";
    document.getElementById("tipAmount").textContent = "R$ 0,00";
    document.getElementById("tip").textContent = "R$ 0,00";
}
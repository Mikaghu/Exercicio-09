function calculateAndNotify() {
    let num1 = parseInt(document.getElementById("n1").value);
    let num2 = parseInt(document.getElementById("n2").value);

    let result = num1 * num2;

    document.getElementById("res").innerHTML = `= ${result}`;

    Swal.fire({
        title: "Sucesso!",
        text: `O resultado da multiplicação é: ${result}`,
        icon: "success",
        confirmButtonText: "OK",
    });
}

const calculateButton = document.getElementById("calculateBtn");

if (calculateButton) {
    calculateButton.addEventListener("click", calculateAndNotify);
}
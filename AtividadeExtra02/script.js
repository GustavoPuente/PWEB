function calcularIMC() {
    let altura = Number(document.getElementById("altura").value.replace(",", "."));
    let peso = Number(document.getElementById("peso").value.replace(",", "."));

    if (altura <= 0 || peso <= 0) {
        alert("Informe a altura e o peso corretamente.");
        return;
    }

    let imc = peso / (altura * altura);
    let classificacao = "";
    let grau = "";

    if (imc < 18.5) {
        classificacao = "Magreza";
        grau = "0";
    } else if (imc < 25) {
        classificacao = "Normal";
        grau = "0";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
        grau = "I";
    } else if (imc < 40) {
        classificacao = "Obesidade";
        grau = "II";
    } else {
        classificacao = "Obesidade Grave";
        grau = "III";
    }

    document.getElementById("resultado").innerHTML =
        "<h3>Seu IMC é " + imc.toFixed(2) + "</h3>" +
        "Classificação: " + classificacao + "<br>" +
        "Obesidade (grau): " + grau;
}

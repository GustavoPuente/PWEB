let pessoas = [];
const totalPessoas = 45;

function registrar() {
    let idade = Number(document.getElementById("idade").value);
    let sexo = document.getElementById("sexo").value;
    let opiniao = Number(document.getElementById("opiniao").value);

    if (pessoas.length >= totalPessoas) {
        alert("As 45 respostas já foram registradas.");
        return;
    }

    if (idade <= 0 || sexo == "" || opiniao == 0) {
        alert("Preencha todos os campos.");
        return;
    }

    pessoas.push({ idade: idade, sexo: sexo, opiniao: opiniao });

    document.getElementById("contador").innerText = "Respostas: " + pessoas.length + " de " + totalPessoas;
    document.getElementById("idade").value = "";
    document.getElementById("sexo").value = "";
    document.getElementById("opiniao").value = "";

    if (pessoas.length == totalPessoas) {
        mostrarResultado();
    }
}

function mostrarResultado() {
    if (pessoas.length == 0) {
        alert("Nenhuma resposta registrada.");
        return;
    }

    let somaIdades = 0;
    let maisVelha = pessoas[0].idade;
    let maisNova = pessoas[0].idade;
    let pessimo = 0;
    let otimoEBom = 0;
    let mulheres = 0;
    let homens = 0;
    let outros = 0;

    for (let pessoa of pessoas) {
        somaIdades += pessoa.idade;

        if (pessoa.idade > maisVelha) {
            maisVelha = pessoa.idade;
        }

        if (pessoa.idade < maisNova) {
            maisNova = pessoa.idade;
        }

        if (pessoa.opiniao == 1) {
            pessimo++;
        }

        if (pessoa.opiniao == 4 || pessoa.opiniao == 3) {
            otimoEBom++;
        }

        if (pessoa.sexo == "feminino") {
            mulheres++;
        } else if (pessoa.sexo == "masculino") {
            homens++;
        } else {
            outros++;
        }
    }

    let media = somaIdades / pessoas.length;
    let porcentagem = (otimoEBom / pessoas.length) * 100;

    document.getElementById("resultado").innerHTML =
        "<h3>Resultado</h3>" +
        "Média de idade: " + media.toFixed(1) + " anos<br>" +
        "Pessoa mais velha: " + maisVelha + " anos<br>" +
        "Pessoa mais nova: " + maisNova + " anos<br>" +
        "Responderam péssimo: " + pessimo + "<br>" +
        "Responderam ótimo e bom: " + porcentagem.toFixed(1) + "%<br>" +
        "Mulheres: " + mulheres + "<br>" +
        "Homens: " + homens + "<br>" +
        "Outros: " + outros;
}

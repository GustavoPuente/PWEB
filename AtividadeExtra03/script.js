let funcionario1A = new Object();
funcionario1A.matricula = 1001;
funcionario1A.nome = "Carlos Silva";
funcionario1A.funcao = "Analista";

let funcionario1B = {
    matricula: 1002,
    nome: "Mariana Souza",
    funcao: "Gerente"
};

const objEmpresa = { empresa: "Fatec" };
const funcionario1C = Object.create(objEmpresa, {
    matricula: { value: 1003 },
    nome: { value: "Pedro Santos" },
    funcao: { value: "Técnico" }
});

let aluno1A = new Object();
aluno1A.ra = 2024001;
aluno1A.nome = "Ana Oliveira";
aluno1A.turma = "1A";

let aluno1B = {
    ra: 2024002,
    nome: "Lucas Pereira",
    turma: "2B"
};

const objCurso = { curso: "ADS" };
const aluno1C = Object.create(objCurso, {
    ra: { value: 2024003 },
    nome: { value: "Julia Costa" },
    turma: { value: "3C" }
});

function mostrarFuncionario(titulo, funcionario) {
    document.getElementById("funcionarios").innerHTML +=
        "<div class='card'><strong>" + titulo + "</strong><br>" +
        "Matrícula: " + funcionario.matricula + "<br>" +
        "Nome: " + funcionario.nome + "<br>" +
        "Função: " + funcionario.funcao + "</div>";
}

function mostrarAluno(titulo, aluno) {
    document.getElementById("alunos").innerHTML +=
        "<div class='card'><strong>" + titulo + "</strong><br>" +
        "RA: " + aluno.ra + "<br>" +
        "Nome: " + aluno.nome + "<br>" +
        "Turma: " + aluno.turma + "</div>";
}

mostrarFuncionario("1ª forma - new Object()", funcionario1A);
mostrarFuncionario("2ª forma - Objeto literal", funcionario1B);
mostrarFuncionario("3ª forma - Object.create()", funcionario1C);

mostrarAluno("1ª forma - new Object()", aluno1A);
mostrarAluno("2ª forma - Objeto literal", aluno1B);
mostrarAluno("3ª forma - Object.create()", aluno1C);

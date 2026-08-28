console.log("Programa em JS");
alert("Programa em JS excutado");

/*O aluno deve desenvolver um pequeno programa em JavaScript que recebe dados de um aluno e determina sua situação acadêmica.

O programa deverá:

- Criar uma variável para armazenar o nome do aluno.
- Criar duas variáveis para armazenar as notas da primeira e segunda avaliação.
- Calcular a média das duas notas.
- Utilizar uma constante para armazenar a média mínima para a aprovação, que será 7.
- Utilizar if, else if e else para determinar a situação: média maior ou igual a 7, aluno APROVADO; média maior ou igual a 5 e menor que 7, RECUPERAÇÃO; média menor que 5, REPROVADO.
- Se o aluno estiver em recuperação, o programa deve solicitar a nota da recuperação, e caso seja menor que 5 o aluno está REPROVADO, caso contrário, o aluno está APROVADO.
- Exiba no console os seguintes dados: Nome do aluno, Nota 1, Nota 2, Média, Nota de Recuperação (se tiver) e Situação do Aluno.*/



let nomeAluno = prompt("Informe o nome do aluno: ");

let nota1 = parseFloat(prompt("Informe a nota da primeira avaliação: "));
let nota2 = parseFloat(prompt("Informe a nota da segunda avaliação: "));

let media = (nota1 + nota2) / 2;

const mediaMinima = 7;

let situacao;

if (media >= mediaMinima) {
    situacao = "APROVADO";
} else if (media >= 5) {
    situacao = "RECUPERAÇÃO";
} else {
    situacao = "REPROVADO";
}

if (situacao === "RECUPERAÇÃO") {
    let notaRecuperacao = parseFloat(prompt("Informe a nota da recuperação: "));
    if (notaRecuperacao >= 5) {
        situacao = "APROVADO";
    } else {
        situacao = "REPROVADO";
    }
}


console.log("Nome do aluno: " + nomeAluno);
console.log("Nota 1: " + nota1);
console.log("Nota 2: " + nota2);
console.log("Média: " + media);
console.log("Situação: " + situacao);


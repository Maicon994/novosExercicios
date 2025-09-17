//Exercicio 4 - Calcular media de 3 alunos com 2 notas
//Bloco de notas: O usuario deve inserir o nome e as 2 notas de 3 alunos. O programa deve calcular a média de cada aluno e exibir uma mensagem com o nome do aluno e sua média e dizer se foi ou não aprovado.
const prompt = require('prompt-sync')();
console.log("Cálculo de Média dos Alunos");
const alunos = [];

for (let i = 0; i < 3; i++) {
    const nome = prompt(`Por favor, insira o nome do aluno ${i + 1}: `);
    const nota1 = parseFloat(prompt(`Insira a primeira nota de ${nome}: `));
    const nota2 = parseFloat(prompt(`Insira a segunda nota de ${nome}: `));
    const media = ((nota1 + nota2) / 2).toFixed(2);
    const status = media >= 7 ? "Aprovado" : "Reprovado";
    alunos.push({ nome, media, status });
}

console.log("Resultados:");
alunos.forEach(aluno => {
    console.log(`Nome: ${aluno.nome}, Média: ${aluno.media}, Status: ${aluno.status}`);
});

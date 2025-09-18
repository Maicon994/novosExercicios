//Exercicio 4 - Calcular media de 3 alunos com 2 notas
//Bloco de notas: O usuario deve inserir o nome e as 2 notas de 3 alunos. O programa deve calcular a média de cada aluno e exibir uma mensagem com o nome do aluno e sua média e dizer se foi ou não aprovado.

let alunos = [
    {nome: "Xiru", nota1: 7.5, nota2: 8},
    {nome: "Zezinho", nota1: 6, nota2: 5.5},
    {nome: "Mariazinha", nota1: 9, nota2: 8.5}
]
for(let i = 0; i < alunos.length; i++){
    let media = (alunos[i].nota1 + alunos[i].nota2) / 2
    if(media >= 7){
        console.log(`O aluno ${alunos[i].nome} foi aprovado com a média ${media}`)
    }
    else{
        console.log(`O aluno ${alunos[i].nome} foi reprovado com a média ${media}`)
    }
}



//Exercicio 1 - Cardápio de Restaurante (o usuario deve escolher uma opção do cardápio e o programa deve exibir a refeição escolhida)

const prompt = require('prompt-sync')();
console.log("Bem-vindo ao Restaurante!");
console.log("Escolha uma opção do cardápio:");
console.log("1 - Pizza");
console.log("2 - Hambúrguer");
console.log("3 - Salada");
console.log("4 - Refrigerante");
const escolha = prompt("Digite o número da sua escolha: "); 
let refeicao;

switch (escolha) {
    case '1':
        refeicao = "Pizza";
        break;
    case '2':
        refeicao = "Hambúrguer";
        break;
    case '3':
        refeicao = "Salada";
        break;
    case '4':
        refeicao = "Refrigerante";
        break;
    default:
        refeicao = "Opção inválida";
        break;
}

console.log("Você escolheu: " + refeicao);


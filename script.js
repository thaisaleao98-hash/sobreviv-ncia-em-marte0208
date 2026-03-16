alert("oi");
let oxigenio = Number(prompt("Insira a quantidade de oxigênio restante(litros):"));
let pessoas = Number(prompt("Insira a quantidade de pessoas em marte:"));
const consumoDiario = 15; // litros por pessoa

let consumoBase = pessoas * consumoDiario;
let diasRestantes = oxigenio / consumoBase;

alert(`Relatório de Marte:Restam ${diasRestantes.toFixed(0)} dias de oxigenio!`);

alert("oi");
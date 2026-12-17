const botaoContato = document.getElementById("botao-contato");
const paragrafoContato = document.getElementById("contato");

botaoContato.addEventListener("click" , function () {
 paragrafoContato.textContent = "jonatanmachado2005@gmail.com";
});

const campoNota1 = document.getElementById("nota1");
const campoNota2 = document.getElementById("nota2");
const botaoCalcular = document.getElementById("botao-calcular");
const paragrafoResultado = document.getElementById("resultado");

botaoCalcular.addEventListener("click" , function () {
const nota1 = number(campoNota1.value);
const nota2 = number(campoNota2.value);

const media = (nota1 + nota2) / 2;
 
paragrafoResultado.textContent = "sua média é" + media;
})
if (media >= 6) {
    paragrafoResultado.textContent += " - Aprovado";
} else {
    paragrafoResultado.textContent += " - Reprovado";
};
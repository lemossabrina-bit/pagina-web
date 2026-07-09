let contador = 0;

const botao = document.getElementById("btnContador");
const texto = document.getElementById("contador");

botao.addEventListener("click", function () {
    contador++;
    texto.textContent = contador;

    if (contador >= 10) {
        alert("Parabéns! Você chegou a 10 cliques.");
    }
});
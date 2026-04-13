function mostrarMensagem() {
    let msg = document.getElementById("mensagem");
    document.getElementById("musica").play();
    msg.innerText = "Eu te amo ❤️";
    msg.classList.add("mostrar");
}
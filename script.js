function ampliarImagem(src) {
    const overlay = document.getElementById('overlay');
    const img = document.getElementById('imagem-ampliada');
    img.src = src;
    overlay.classList.add('ativo');
}

function fecharImagem() {
    const overlay = document.getElementById('overlay');
    const img = document.getElementById('imagem-ampliada');
    overlay.classList.remove('ativo');
    setTimeout(() => img.src = "", 300);
}

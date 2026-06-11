const bola = document.getElementById('bola');
const sombra = document.getElementById('sombra');
const dica = document.getElementById('dica');
const cena = document.getElementById('cena');
let em_acao = false;

cena.addEventListener('click', () => {
    if (em_acao) return;
    em_acao = true;
    dica.classList.add('oculta');

    bola.classList.remove('pulando');
    sombra.classList.remove('pulando');
    void bola.offsetWidth; // força reflow para reiniciar animação

    bola.classList.add('pulando');
    sombra.classList.add('pulando');

    setTimeout(() => {
        bola.classList.remove('pulando');
        sombra.classList.remove('pulando');
        em_acao = false;
    }, 560);
});
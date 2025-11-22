const grid = document.querySelector('.grid');
const oJogador = document.querySelector('.jogador');
const contador = document.querySelector('.tempo');
const button = document.querySelector('.button_voltar');


const dados = [
    'picapau',
    'pernalonga',
     'pluto',
     'taz',
     'mickey',
     'donald',
     'tom',
     'pateta',
     'frajola',
     'george',
     'coiote',
     'pantera',
];

const criarElemento = (tag, className) => {
    const element = document.createElement(tag);
    element.className = className;
    return element;
}

let primeiraCarta = '';
let segundaCarta = '';

const fim = () =>{
    const desativado = document.querySelectorAll('.desativa_carta');

    if(desativado.length === 24){
        clearInterval(this.loop);
        button.removeAttribute('disabled');
        alert(`Parabéns!!!`);
    }
}

const checarCarta = () => {
    const primeiroDado = primeiraCarta.getAttribute('data-dado');    
    const segundoDado = segundaCarta.getAttribute('data-dado');

    if(primeiroDado === segundoDado){

        primeiraCarta.firstChild.classList.add('desativa_carta');
        segundaCarta.firstChild.classList.add('desativa_carta');
        primeiraCarta = '';
        segundaCarta = '';      

    }else {
        setTimeout(() => {
            primeiraCarta.classList.remove('revela_carta');
            segundaCarta.classList.remove('revela_carta');
            primeiraCarta = '';
            segundaCarta = '';

        }, 900);
    } fim();

}

const revelaCarta = ({target}) => {

    if(target.parentNode.className.includes('revela_carta')){
        return;
    }

    if (primeiraCarta === ''){
        target.parentNode.classList.add('revela_carta');
        primeiraCarta = target.parentNode;
    } else if(segundaCarta === ''){
        target.parentNode.classList.add('revela_carta');
        segundaCarta = target.parentNode;

        checarCarta();
    }
    target.parentNode.classList.add('revela_carta');
}

const criarCarta = (dado) => {

    const card = criarElemento('div', 'card');    
    const frente = criarElemento('div', 'carta frente');
    const verso = criarElemento('div', 'carta verso');

    frente.style.backgroundImage = `url('../img/${dado}.jpg')`;

    card.appendChild(frente);
    card.appendChild(verso);

    card.addEventListener('click', revelaCarta);
    card.setAttribute('data-dado', dado);

    return card;
}



const carregarJogo = () => {

    const duplicar = [ ... dados, ...dados];

    const shuffledArray = duplicar.sort(() => Math.random() - 0.5);
    
    shuffledArray.forEach((dado) => {
        const card = criarCarta(dado);
        grid.appendChild(card);
    })

} 

const starTempo = () => {
   this.loop = setInterval(
        () => {
            const timer = +contador.innerHTML;
            contador.innerHTML = timer + 1;
        }, 1000);
}

window.onload = () => {
    
    oJogador.innerHTML = localStorage.getItem('jogador');
    starTempo();
    carregarJogo();
}


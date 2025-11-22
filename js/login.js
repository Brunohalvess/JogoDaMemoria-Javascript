const input = document.querySelector('.login_input');
const button = document.querySelector('.button_play');
const form = document.querySelector('.login-form');

const validarInput = ({target}) =>{
    if(target.value.length > 2){
        button.removeAttribute('disabled');
        return;
    }  button.setAttribute('disabled', '');
}

const formSubmit = (event) => {
    event.preventDefault();
    localStorage.setItem('jogador', input.value);
    window.location = "./jogo/jogo.html";
}

input.addEventListener('input', validarInput);
form.addEventListener('submit', formSubmit);
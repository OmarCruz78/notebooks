

const head = document.querySelector('#h1');

function changeHead() {
    head.innerText = 'New Head';
}

head.addEventListener('click', changeHead);
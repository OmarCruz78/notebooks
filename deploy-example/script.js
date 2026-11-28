

const head = document.querySelector('#head');

function changeHead() {
    head.innerText = 'New Head';
}

head.addEventListener('click', changeHead);

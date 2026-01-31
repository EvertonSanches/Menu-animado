const helloThere = document.querySelector('.hello')
const thereHello = document.querySelector('.there')


document.addEventListener('DOMContentLoaded', () => {
    const thereHello = document.querySelector('.there');
    if (thereHello) {
        thereHello.classList.add('active');
    }
}
);


document.addEventListener('DOMContentLoaded', () => {
    const helloThere = document.querySelector('.hello');
    if (helloThere) {
        helloThere.classList.add('active');
    }
}
);




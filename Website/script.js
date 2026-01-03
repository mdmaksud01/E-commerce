let search = document.querySelector('.searchbar');

document.querySelector('#search').onclick = () => {
    search.classList.toggle('active');
    favorite.classList.remove('active');
    checkout.classList.remove('active');
    menubar.classList.remove('active');
}

let favorite = document.querySelector('.favorite');

document.querySelector('#favorite').onclick = () => {
    favorite.classList.toggle('active');
    search.classList.remove('active');
    checkout.classList.remove('active');
    menubar.classList.remove('active');
}

let checkout = document.querySelector('.checkout');

document.querySelector('#checkout').onclick = () => {
    checkout.classList.toggle('active');
    search.classList.remove('active');
    favorite.classList.remove('active');
    menubar.classList.remove('active');
}

let menubar = document.querySelector('.mainmenu');

document.querySelector('#menubar').onclick = () => {
    menubar.classList.toggle('active');
    search.classList.remove('active');
    favorite.classList.remove('active');
    checkout.classList.remove('active');
}


window.onscroll = () => {
    search.classList.remove('active');
    favorite.classList.remove('active');
    checkout.classList.remove('active');
    menubar.classList.remove('active');
}


const product = [
    {
        
    }
]
const allHoverImages = document.querySelectorAll('.hover-cont div img');
const imgContainer = document.querySelector('.img-cont');
window.addEventListener('DOMContentLoaded',()=>{
    allHoverImages[0].parentElement.classList.add('active')
})

allHoverImages.forEach((image) => {
    image.addEventListener('mouseover',() => {
        imgContainer.querySelector('img').src = image.src;
        resetActiveImg();
        image.parentElement.classList.add('active');
    })
})

function resetActiveImg(){
    allHoverImages.forEach((img) => {
        img.parentElement.classList.remove('active');
    });
}

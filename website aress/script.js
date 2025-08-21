const heroSection = document.getElementById("hero");

const images = [
    "third.jpg",
    "image.jpg",
    "second.jpg",

];

let index = 0;

function changeBackground() {
    heroSection.style.backgroundImage = `url('${images[index]}')`;
    index = (index + 1) % images.length;
}

changeBackground();
setInterval(changeBackground, 4000);







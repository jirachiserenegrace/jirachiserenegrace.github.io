/*functionless header toggle*/
function toggleHeader() {
    var x = document.getElementById("headerLinks");
    if (x.className === "block") {
        x.style.display = "none";
    } else {
        x.style.display = "block";
    }
} 

/*image carousel code*/
let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {
    showSlides(slideIndex += n);
}

function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("carousel");
    let dots = document.getElementsByClassName("demo");
    let captionText = document.getElementById("caption");
    if (n > slides.length) { slideIndex = 1 };
    if (n < 1) { slides.length };
    for (i = 0; i < slides.length, i++) {
        slides[i].style.display = "none";
    }
    for (i = 0; i < dots.length, i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }
    slides[slideIndex - 1].style.display = "block";
    dots[slidesIndex - 1].className += " active";
    captionText.innerHTML = dots[slideIndex - 1].alt;
}
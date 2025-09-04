
function go_to() {
    const inputs = document.getElementsByClassName("input401");
    const input = inputs[0];
    input.addEventListener("keypress", function(event) {
      if (event.key === "Enter") {
        alert("sorry not found")
      }
    });
  }
  go_to();




let slideIndex = 1;
let slideInterval;
showSlides(slideIndex);


function startSlideShow() {
    clearInterval(slideInterval);
    slideInterval = setInterval(function() {
        plusSlides(1); 
    }, 4000);
}


function go_up(n){
    clearInterval(slideInterval);
    showSlides(slideIndex += n);
}

function plusSlides(n) {

    showSlides(slideIndex += n);

    startSlideShow();
}

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("img401");
    
    if (n > slides.length) slideIndex = 1;
    if (n < 1) slideIndex = slides.length;
        
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
        
    };
    slides[slideIndex - 1].style.display = "block";
    
}

startSlideShow();


document.querySelector(".button401").onclick = function() {
    const template = document.querySelectorAll(".product406 > a");
    template.forEach(div => {
    const newItem = div.cloneNode(true);
    const template1 = document.querySelector(".product402 a");
    template1.parentNode.appendChild(newItem);});
    const template2 = document.querySelector(".button401")
    template2.style.display = "none";
};


document.querySelector(".button403").onclick = function() {
    const template2 = document.querySelectorAll(".product409 > a ");
    template2.forEach(div => {
    const newItem2= div.cloneNode(true); 
    const template3 = document.querySelector(".product407 a");
    template3.parentNode.appendChild(newItem2);
});
 const button = document.querySelector(".button403");
 button.style.display="none";
 };
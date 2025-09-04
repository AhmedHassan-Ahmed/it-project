document.addEventListener('DOMContentLoaded', function() {
    const clickablePhotos = document.querySelectorAll('.clickable-photo');
    const mainPhoto = document.getElementById('main-photo');
    const mainArticle = document.getElementById('main-article');
    const originalImage = mainPhoto.src;
    const originalArticle = mainArticle.innerHTML;
    
    clickablePhotos.forEach(function(photo) {
        photo.addEventListener('click', function() {
            mainPhoto.src = this.src;
            const title = this.getAttribute('data-article-title');
            const content = this.getAttribute('data-article-content');
            
            mainArticle.innerHTML = `
                <h1>${title}</h1>
                <p>${content}</p>
            `;
            
            mainPhoto.onclick = function() {
                mainPhoto.src = originalImage;
                mainArticle.innerHTML = originalArticle;
            };
        });
    });
});
const thumbnails = document.querySelectorAll(".clickable-photo");
const mainPhoto = document.getElementById("main-photo");

thumbnails.forEach(thumb => {
  thumb.addEventListener("click", () => {
    mainPhoto.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
});
function validateEmail() {
    const email = document.getElementById("email").value.trim();
    const emailPattern = /^\S+@\S+\.\S+$/;

    if (email === "") {
      alert("Email cannot be empty.");
      return;
    }

    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    alert("Email is valid!");
}
function validateEmail() {
  const email = document.getElementById("email-2").value.trim();
  const emailPattern = /^\S+@\S+\.\S+$/;
  
  if (email === "") {
    alert("Email cannot be empty.");
    return false;
  }
  
  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address.");
    return false;
  }
  
  alert("Email is valid!");
  return true;
}
document.getElementById("opinionForm").addEventListener("submit", function(e) {
  e.preventDefault();
  
  if (validateEmail()) {
    alert("Your opinion was sent successfully!");
    this.reset();
  }
});

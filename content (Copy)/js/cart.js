function showBox() {
    document.getElementById("Box").style.display = "grid";
    document.getElementById("hide-button").style.display = "none";
}
const heart = document.querySelectorAll('.fa-heart')
var countlive = document.getElementById('num');


function favory(n) {
    let count=parseInt(countlive.textContent);
    if(heart[n].style.color === "red"){
        heart[n].style.color="#555";
        countlive.textContent= count - 1;
        if(count>1){countlive.style.display="grid";}
        else{countlive.style.display="none";}
    }
    else{
        heart[n].style.color="red";
        countlive.textContent= count + 1 ;
        countlive.style.display="grid";
    }
};


const imageBoxes = document.querySelectorAll('.related-image > div');
imageBoxes.forEach((box) => {
    box.addEventListener('mouseenter', function(){
        imageBoxes.forEach((b) => {
                if (b !== box) {
                    b.style.opacity = '0.5';
                }
            }
        );
    }
);
    box.addEventListener('mouseleave', function() {
                    imageBoxes.forEach((b) => {
                        b.style.opacity = '1';
                    } 
                );
            }
        );
    }
);
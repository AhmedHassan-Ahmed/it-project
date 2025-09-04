function submitted(event) {
    event.preventDefault();
    const email = document.getElementById("Email").value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const username = document.getElementById("Name").value;
    const company = document.getElementById("Company").value;
    const street = document.getElementById("Street").value;
    const city = document.getElementById("City").value;
    const phone = document.getElementById("Phone").value;

    if(username == "") {document.getElementById("nameerror").style.display = "grid";} 
    else {document.getElementById("nameerror").style.display = "none";}

    if(company == "") {document.getElementById("companyerror").style.display = "grid";} 
    else {document.getElementById("companyerror").style.display = "none";}

    if(street == "") {document.getElementById("streeterror").style.display = "grid";} 
    else {document.getElementById("streeterror").style.display = "none";}

    if(phone == ""){document.getElementById("phoneerror").style.display = "grid";}
    else{document.getElementById("phoneerror").style.display = "none";}

    if(city == ""){document.getElementById("cityerror").style.display = "grid";}
    else{document.getElementById("cityerror").style.display = "none";}

    if(email == ""){document.getElementById("emailerror").style.display = "grid";}
    else if(!emailRegex.test(email)){
        document.getElementById("emailerror").textContent = "please enter a valid email address.";
        document.getElementById("emailerror").style.display = "grid";
    }
    else{document.getElementById("emailerror").style.display = "none";}

}
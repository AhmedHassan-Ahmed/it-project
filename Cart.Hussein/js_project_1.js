function checkPasswordStrength(password) {
    let strength = 0;

    if (password.length >= 8) strength++;
    if (password.match(/[A-Z]/)) strength++;
    if (password.match(/[a-z]/)) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[$@#&!-+=()]/)) strength++;

    switch (strength) {
        case 5:
            return "Very strong password";
        case 4:
            return "Strong password";
        case 3:
            return "Medium strength password";
        case 2:
            return "Weak password";
        default:
            return "Very weak password";
    }
}

function updateStrength() {
    let password = document.getElementById("password").value;
    let strengthText = checkPasswordStrength(password);
    document.getElementById("strength").innerText = strengthText;
}
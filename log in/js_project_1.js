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
document.getElementById("password").addEventListener("input", function() {
    let password = this.value;
    let message = document.getElementById("message");

    // Check conditions
    let lengthValid = password.length > 8;
    let uppercaseValid = /[A-Z]/.test(password);
    let lowercaseValid = /[a-z]/.test(password);
    let numberValid = /[0-9]/.test(password);
    let symbolValid = /[\+\_]/.test(password);

    let errorMessage = "Password must:";
    if (!lengthValid) errorMessage += " be more than 8 characters,";
    if (!uppercaseValid) errorMessage += " contain at least one uppercase letter,";
    if (!lowercaseValid) errorMessage += " contain at least one lowercase letter,";
    if (!numberValid) errorMessage += " contain at least one number,";
    if (!symbolValid) errorMessage += " contain at least one of the symbols:$@#&!-+=() ";

    if (lengthValid && uppercaseValid && lowercaseValid && numberValid && symbolValid) {
        message.textContent = " Very Strong password!";
        message.style.color = "green";
    } else {
        message.textContent = errorMessage.slice(0, -1); // Remove the last comma
        message.style.color = "blue";
    }
});
document.getElementById("submit").addEventListener("click", function(event) {
    event.preventDefault(); // Prevent form submission initially
    
    let inputs = [
        { id: "input1", messageId: "msg1" },
        { id: "input2", messageId: "msg2" },
        { id: "password", messageId: "msg3" }
    ]; // IDs of inputs and their corresponding message elements
    let isValid = true;

    inputs.forEach(function(input) {
        let inputField = document.getElementById(input.id);
        let message = document.getElementById(input.messageId); // Corresponding message element

        if (inputField.value.trim() === "") {
            message.textContent = " This field cannot be empty.";
            message.style.color = "blue";
            isValid = false;
        } else {
            message.textContent = ""; // Clear message if input is valid
        }
    });

    // If all fields are valid, allow form submission
    if (isValid) {
        document.querySelector("form").submit();
    }
});
function checkEmail() {
    const email = document.getElementById("input2").value;
    const result = document.getElementById("result");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Show message only if the email is invalid
    if (!emailPattern.test(email)) {
      result.textContent = "Invalid email address";
      result.style.color = "blue";
    } else {
      result.textContent = ""; // Clear the message if valid
    }
  }


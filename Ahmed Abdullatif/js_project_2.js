document.getElementById("submit").addEventListener("click", function(event) {
    event.preventDefault(); // Prevent form submission initially
    
    let inputs = [
        { id: "email", messageId: "msg1" },
        { id: "password", messageId: "msg2" }
    ]; // IDs of inputs and their corresponding message elements
    let isValid = true;

    inputs.forEach(function(input) {
        let inputField = document.getElementById(input.id);
        let message = document.getElementById(input.messageId); // Corresponding message element

        if (inputField.value.trim() === "") {
            message.textContent = " This field cannot be empty.";
            message.style.color = "red";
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
    const email = document.getElementById("email").value;
    const result = document.getElementById("result");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Show message only if the email is invalid
    if (!emailPattern.test(email)) {
      result.textContent = "Invalid email address";
      result.style.color = "red";
    } else {
      result.textContent = ""; // Clear the message if valid
    }
  }

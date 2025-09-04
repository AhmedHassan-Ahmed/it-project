function evaluatePasswordStrength(password) {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    if (strength >= 3) return "strong";
    else if (strength === 2) return "medium";
    else return "weak";
  }

  document.getElementById('profileForm').addEventListener('submit', function(e) {
    const newPassword = document.getElementById("newPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const newStrength = evaluatePasswordStrength(newPassword);
    const confirmStrength = evaluatePasswordStrength(confirmPassword);

    if (newPassword !== confirmPassword) {
      e.preventDefault();
      alert("Passwords do not match.");
    } else if (newStrength === "weak" || confirmStrength === "weak") {
      e.preventDefault();
      alert("Password is too weak. It should be at least medium.");
    } else {
      alert("Profile updated successfully. Thank you for using our website.");
    }
  });

const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");
    const statusMsg = document.getElementById("statusMsg");
    const form = document.getElementById("signupForm");

    function validateEmail() {
      const email = emailInput.value.trim();
      if (email.length <= 3 || !email.includes("@") || !email.includes(".")) {
        emailError.textContent = "Make sure email is more than 3 chracters and has @ andd a .";
        return false;
      }
      emailError.textContent = "";
      return true;
    }

    function validatePassword() {
      const pass = passwordInput.value.trim();
      if (pass.length <= 8) {
        passwordError.textContent = "Make sure password is more than 8 characters.";
        return false;
      }
      passwordError.textContent = "";
      return true;
    }

    emailInput.onchange = () => {
      validateEmail();
      checkStatus();
    };

    passwordInput.onchange = () => {
      validatePassword();
      checkStatus();
    };

    function checkStatus() {
      if (validateEmail() && validatePassword()) {
        statusMsg.textContent = "All good to go!";
        statusMsg.className = "success";
      } else {
        statusMsg.textContent = "";
      }
    }

    form.onsubmit = (e) => {
      e.preventDefault();
      if (validateEmail() && validatePassword()) {
        if (confirm("Are you sure you want to sign up?")) {
          alert("Successful signup!");
        } else {
          // reset inputs and errors
          emailInput.value = "";
          passwordInput.value = "";
          emailError.textContent = "";
          passwordError.textContent = "";
          statusMsg.textContent = "";
        }
      } else {
        alert("Please fix errors before submitting.");
      }
    };
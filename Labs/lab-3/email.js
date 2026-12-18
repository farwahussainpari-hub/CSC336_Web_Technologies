// local part @ domain . suffix (2+ letters); no spaces, exactly one @
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

const emailInput = document.getElementById("email");
const message = document.getElementById("message");

emailInput.addEventListener("input", () => {
    const value = emailInput.value.trim();

    emailInput.classList.remove("valid", "invalid");
    message.classList.remove("ok", "error");

    if (value === "") {            // nothing typed yet: show no message
        message.textContent = "";
        return;
    }

    if (EMAIL_PATTERN.test(value)) {
        emailInput.classList.add("valid");
        message.classList.add("ok");
        message.textContent = "✓ Valid email address";
    } else {
        emailInput.classList.add("invalid");
        message.classList.add("error");
        message.textContent = "✗ Enter a valid email (for example, name@example.com)";
    }
});

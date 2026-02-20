function generatePassword() {
    const length = document.getElementById("length").value;
    const uppercase = document.getElementById("uppercase").checked;
    const lowercase = document.getElementById("lowercase").checked;
    const numbers = document.getElementById("numbers").checked;
    const symbols = document.getElementById("symbols").checked;

    const passwordField = document.getElementById("password");
    const message = document.getElementById("message");

    let characters = "";

    if (uppercase) characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (lowercase) characters += "abcdefghijklmnopqrstuvwxyz";
    if (numbers) characters += "0123456789";
    if (symbols) characters += "!@#$%^&*()_+{}[]<>?";

    if (characters === "") {
        message.className = "text-danger";
        message.innerText = "Please select at least one option.";
        return;
    }

    let password = "";

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        password += characters[randomIndex];
    }

    passwordField.value = password;
    message.className = "text-success";
    message.innerText = "Password generated successfully!";
}

function copyPassword() {
    const passwordField = document.getElementById("password");
    const message = document.getElementById("message");

    if (passwordField.value === "") {
        message.className = "text-danger";
        message.innerText = "No password to copy.";
        return;
    }

    passwordField.select();
    document.execCommand("copy");

    message.className = "text-success";
    message.innerText = "Password copied to clipboard!";
}

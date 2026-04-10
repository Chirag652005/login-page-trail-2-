const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if(username === "chirag" && password === "1234") {
        message.style.color = "lightgreen";
        message.textContent = "Login Successful 🚀";
    } 
    else {
        message.style.color = "red";
        message.textContent = "Try forgotting your password ❌";
    }
});

alert("Use the following credentials to login:\nUsername :: chirag\nPassword :: 1234");
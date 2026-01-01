// ------ SIGNUP FUNCTION -------
function signupUser() {
    const name = document.getElementById("signupName").value;
    const email = document.getElementById("signupEmail").value;
    const pass = document.getElementById("signupPass").value;

    if(name === "" || email === "" || pass === ""){
        document.getElementById("signupError").innerText = "All fields are required!";
        return;
    }

    // Save user to localStorage
    const userData = {
        name: name,
        email: email,
        password: pass
    };

    localStorage.setItem("user", JSON.stringify(userData));

    alert("Signup Successful! Now Login.");
    window.location.href = "login.html";
}



// ------ LOGIN FUNCTION -------
function loginUser() {
    const email = document.getElementById("loginEmail").value;
    const pass = document.getElementById("loginPass").value;

    const savedUser = JSON.parse(localStorage.getItem("user"));

    if(!savedUser){
        document.getElementById("loginError").innerText = "No account found. Please signup first.";
        return;
    }

    if(email !== savedUser.email){
        document.getElementById("loginError").innerText = "Email/Phone does not exist!";
        return;
    }

    if(pass !== savedUser.password){
        document.getElementById("loginError").innerText = "Wrong Password!";
        return;
    }

    alert("Login Successful!");
    window.location.href = "index.html"; // redirect to main site
}

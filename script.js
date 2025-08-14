function signup() {
    const username = document.getElementById("signupname").value.trim();
    const password = document.getElementById("signuppassword").value.trim();
    const email = document.getElementById("signupemail").value.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;    
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{6,15}$/;


    if (!username || !password || !email) {
        alert("Please fill in all fields.");
        return;
    }

    if (!emailRegex.test(email)) {
        alert("please enter a valid email address");
        return;
    }

    if (!passwordRegex.test(password)) {
        alert("Password first letter is captial must be at least 6 characters long and include at least one letter and one number.");
        return;
    }


    if (localStorage.getItem(username)) {
        alert("Username already exists.");
        return;
    }
    
    const userData = { username, password, email };
    localStorage.setItem(username, JSON.stringify(userData));

    alert("Signup successful, please login.");


    document.getElementById("signupname").value = "";
    document.getElementById("signuppassword").value = "";
    document.getElementById("signupemail").value = "";

    toggleform();
}


function login() {
    const inputname = document.getElementById("loginpname").value.trim();
    const inputpassword = document.getElementById("loginpassword").value.trim();
    const inputemail = document.getElementById("loginemail").value.trim();
    const storedUser = localStorage.getItem(inputname);

    if (!storedUser) {
        alert("User not found.");
        return;
    }

    const { username, password, email } = JSON.parse(storedUser);

    if (inputname === username && inputpassword === password && inputemail === email) {


          const token = "token_" + Math.random().toString(36).substring(2);


      localStorage.setItem("token", token);



        document.getElementById('loginpname').value = '';
        document.getElementById('loginpassword').value = '';
        document.getElementById('loginemail').value = "";

        showwelcome(username);
    } else {
        alert("Invalid username or password.");
    }
}


function showwelcome(username) {
    document.getElementById("contanier_1").style.display = 'none';
    document.getElementById("contanier_2").style.display = 'none';
    document.getElementById("welcomeUser").textContent = username;
    document.getElementById("welcomePage").style.display = 'block';
}


function logout() {
    document.getElementById("contanier_1").style.display = 'block';
    document.getElementById("contanier_2").style.display = 'none';
    document.getElementById("welcomePage").style.display = 'none';

    document.getElementById('loginpname').value = '';
    document.getElementById('loginpassword').value = '';
}

function toggleform() {
    const signupForm = document.getElementById("contanier_1");
    const loginForm = document.getElementById("contanier_2");

    if (signupForm.style.display === 'none') {
        signupForm.style.display = 'block';
        loginForm.style.display = 'none';

    } else {
        signupForm.style.display = 'none';
        loginForm.style.display = 'block';
    }
}


window.onload = function () {
    document.getElementById("contanier_1").style.display = 'block';
    document.getElementById("contanier_2").style.display = 'none';
    document.getElementById("welcomePage").style.display = 'none';
}

// --- COOKIE HELPERS ---
function setCookie(name, value) {
    document.cookie = `${name}=${value}; path=/; max-age=3600`;
}

function getCookie(name) {
    let value = "; " + document.cookie;
    let parts = value.split("; " + name + "=");
    if (parts.length === 2) return parts.pop().split(";").shift();
}

// --- LOGIN LOGIC ---
function handleLogin() {
    const user = document.getElementById('username').value;
    if (user) {
        setCookie("username", user); // Save username into cookie
        window.location.href = "register.html"; // Redirect to register.html
    } else {
        alert("Enter a username!");
    }
}

// --- REGISTER PAGE LOGIC ---
function checkCookie() {
    let username = getCookie("username");
    if (!username) {
        window.location.href = "index.html"; // Redirect if no cookie exists
    } else {
        document.getElementById("welcomeMsg").innerText = "Welcome, " + username;
        displayUsers();
    }
}

function saveUser() {
    const fullName = document.getElementById("fullName").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;

    if (!fullName || !email || !phone) return alert("Fill all fields");

    // Convert values into object
    const newUser = { fullName, email, phone }; 
    
    // Get array from local storage, push new user, and save back
    let users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    
    clearForm();
    displayUsers();
}

function displayUsers() {
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let tableBody = document.getElementById("tableBody");
    tableBody.innerHTML = "";

    users.forEach((user, index) => {
        tableBody.innerHTML += `
            <tr>
                <td>${user.fullName}</td>
                <td>${user.email}</td>
                <td>${user.phone}</td>
                <td><button class="btn btn-delete" onclick="deleteUser(${index})">Delete</button></td>
            </tr>`;
    });
}

function deleteUser(index) {
    let users = JSON.parse(localStorage.getItem("users"));
    users.splice(index, 1);
    localStorage.setItem("users", JSON.stringify(users));
    displayUsers();
}

function clearForm() {
    document.getElementById("fullName").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";
}

function logout() {
    document.cookie = "username=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    window.location.href = "index.html";
}
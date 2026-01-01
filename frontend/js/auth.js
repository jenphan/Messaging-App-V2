// frontend/js/auth.js - handle login and registration

let token = '';
let username = '';
let currentServer = null;
let currentChannel = null;

function register() {
    const data = {
        username: document.getElementById('username').value,
        email: document.getElementById('email').value,
        birthday: document.getElementById('birthday').value,
        password: document.getElementById('password').value,
    };

    fetch('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(res => res.json()).then(handleAuthResponse);
}

function login() {
    const data = {
        username: document.getElementById('username').value,
        password: document.getElementById('password').value,
    };

    fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
    }).then(res => res.json()).then(handleAuthResponse);
}

function handleAuthResponse(res) {
    if (res.error) {
        alert(res.error);
    } else {
        token = res.token;
        username = document.getElementById('username').value,
        document.getElementById('auth').style.display = 'none';
        document.getElementById('main').style.display = 'block';
        document.getElementById('displayName').innerText = username;
        fetchServers();
    }
}

function logout() {
    token = '';
    username = '';
    currentServer = null;
    currentChannel = null;
    document.getElementById('auth').style.display = 'block';
    document.getElementById('main').style.display = 'none';
}

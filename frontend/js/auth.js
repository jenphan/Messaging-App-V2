// frontend/js/auth.js - handle login and registration

let token = '';
let username = '';
let currentServer = null;
let currentChannel = null;

window.$ = id => document.getElementById(id);

function showRegister() {
    $('authChoice').style.display = 'none';
    $('loginForm').style.display = 'none';
    $('registerForm').style.display = 'block';
}

function showLogin() {
    $('authChoice').style.display = 'none';
    $('registerForm').style.display = 'none';
    $('loginForm').style.display = 'block';
}

function register() {
    const data = {
        username: $('regUsername').value,
        email: $('regEmail').value,
        birthday: $('regBirthday').value,
        password: $('regPassword').value,
    };

    fetch('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(res => {
        if (res.error) return alert(res.error);
        alert('account created! please login.');
        showLogin();
    });
}

function login() {
    const data = {
        username: $('loginUsername').value,
        password: $('loginPassword').value,
    };

    fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(res => {
        if (res.error) return alert(res.error);
        token = res.token;
        username = $('loginUsername').value;
        $('loginForm').style.display = 'none';
        $('registerForm').style.display = 'none';
        $('authChoice').style.display = 'none';
        $('main').style.display = 'block';
        $('displayName').innerText = username;

        fetchServers();
    });
}

function logout() {
    token = '';
    username = '';
    currentServer = null;
    currentChannel = null;

    $('authChoice').style.display = 'block';
    $('main').style.display = 'none';

    $('userServerList').innerHTML = '';
    $('publicServerList').innerHTML = '';
    $('serverView').style.display = 'none';
    $('channelList').innerHTML = '';
    $('createChannelDiv').style.display = 'none';
    $('channelView').style.display = 'none';
    $('messageList').innerHTML = '';
}

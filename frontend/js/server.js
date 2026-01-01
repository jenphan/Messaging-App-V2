// frontend/js/server.js - handle server creation

function createServer() {
    const name = document.getElementById('serverName').value;
    const isPublic = document.getElementById('serverPublic').checked;

    fetch('http://localhost:3000/api/server/create', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token
        },
        body: JSON.stringify({ name, isPublic })
    })
    .then(res => res.json())
    .then(data => {
        if(data.error) alert(data.error);
        else {
            alert(`Server has been created! ID: ${data.serverId}`);
            fetchServers();
        }
    });
}

function fetchServers() {
    fetch('http://localhost:3000/api/server/public', {
        headers: {'Authorization': 'Bearer ' + token}
    })
    .then(res => res.json())
    .then(servers => {
        const list = document.getElementById('serverList');
        list.innerHTML = '';
        servers.forEach(server => {
            const li = document.createElement('li');
            li.innerText = server.name + ' (ID: ' + server.id + ')';
            li.style.cursor = 'pointer';
            li.onclick = () => enterServer(server);
            list.appendChild(li);
        });
    });
}

function enterServer(server) {
    currentServer = server;
    document.getElementById('serverView').style.display = "block";
    document.getElementById('currentServerName').innerText = server.name;
    fetchChannels(server.id);
}

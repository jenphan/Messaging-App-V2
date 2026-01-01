// frontend/js/server.js - handle server creation

const $ = id => document.getElementById(id);

function createServer() {
    const name = $('serverName').value;
    const isPublic = $('serverPublic').checked;

    fetch('http://localhost:3000/api/server/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
        body: JSON.stringify({ name, isPublic })
    })
    .then(res => res.json())
    .then(data => {
        if(data.error) return alert(data.error);
        alert(`Server has been created! Invite code: ${data.inviteCode}`);
        fetchServers();
    });
}

window.fetchServers = function() {
    fetch('http://localhost:3000/api/server/user', {
        headers: {'Authorization': 'Bearer ' + token}
    })
    .then(res => res.json())
    .then(servers => {
        const list = $('userServerList');
        list.innerHTML = '';
        servers.forEach(server => {
            const li = document.createElement('li');
            li.innerText = server.name + ' (ID: ' + server.id + ')';
            li.style.cursor = 'pointer';
            li.onclick = () => enterServer(server);
            list.appendChild(li);
        });
    });

    fetch('http://localhost:3000/api/server/public', {
        headers: {'Authorization': 'Bearer ' + token}
    })
    .then(res => res.json())
    .then(servers => {
        const list = $('publicServerList');
        list.innerHTML = '';
        servers.forEach(server => {
            const li = document.createElement('li');
            li.innerText = server.name + ' (ID: ' + server.id + ')';
            li.style.cursor = 'pointer';
            li.onclick = () => {
                if(confirm(`Do you want to join ${server.name}?`)) {
                    joinServerById(server.id);
                }
            }
            list.appendChild(li);
        });
    })
}

function enterServer(server) {
    currentServer = server;

    $('serverView').style.display = "block";
    $('currentServerName').innerText = server.name;

    $('channelView').style.display = 'none';
    $('createChannelDiv').style.display = 'none';

    fetchChannels(server.id);
}

function joinServerById(serverId) {
    fetch('http://localhost:3000/api/server/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
        body: JSON.stringify({ serverId })
    })
    .then(res => res.json())
    .then(data => {
        if (data.error) return alert(data.error);
        alert(`Successfully joined server ${data.name}`);
        fetchServers();
    });
}

function joinServerByCode() {
    const inviteCode = prompt("Enter the invite code: ");
    if (!inviteCode) return;

    fetch('http://localhost:3000/api/server/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
        body: JSON.stringify({ inviteCode })
    })
    .then(res => res.json())
    .then(data => {
        if (data.error) return alert(data.error);
        alert(`Successfully joined server ${data.name}`);
        fetchServers();
    });
}

// frontend/js/server.js - handle server creation

async function fetchServers() {
    const userServers = await apiFetch('/api/server/user');
    const publicServers = await apiFetch('/api/server/public');

    const userList = $('userServerList');
    userList.innerHTML = '';
    userServers.forEach(server => appendServerToList(userList, server));

    const publicList = $('publicServerList');
    publicList.innerHTML = '';
    publicServers.forEach(server => appendServerToList(publicList, server, true));
}

function appendServerToList(lists, server, isPublic = false) {
    const li = document.createElement('li');
    li.innerText = server.name + ' (ID: ' + server.id + ')';
    li.style.cursor = 'pointer';
    li.onclick = () => isPublic ? joinServerById(server.id) : enterServer(server);
    lists.appendChild(li);
}

async function createServer() {
    const name = $('serverName').value;
    const isPublic = $('serverPublic').checked;
    const res = await apiFetch('/api/server/create', { method: 'POST', body: JSON.stringify({ name, isPublic })});

    if(res.error) return alert(res.error);
    alert(`Server has been created! Invite code: ${res.inviteCode}`);
    fetchServers();
}

function enterServer(server) {
    currentServer = server;

    $('serverView').style.display = "block";
    $('currentServerName').innerText = server.name;

    $('channelView').style.display = 'none';
    $('createChannelDiv').style.display = 'none';

    fetchChannels(server.id);
}

async function joinServerById(serverId) {
    const res = await apiFetch('/api/server/join', {
        method: 'POST',
        body: JSON.stringify({ serverId })
    });

    if (res.error) return alert(res.error);
    
    alert(`Successfully joined server ${res.name}`);
    fetchServers();
}

async function joinServerByCode() {
    const inviteCode = prompt("Enter the invite code: ");
    if (!inviteCode) return;

    const res = await apiFetch('/api/server/join', {
        method: 'POST',
        body: JSON.stringify({ inviteCode })
    });

    if (res.error) return alert(res.error);

    alert(`Successfully joined server ${res.name}`);
    fetchServers();
}

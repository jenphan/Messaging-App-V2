// frontend/js/channel.js - handles channel creation

function createChannel() {
    const name = document.getElementById('channelName').value;
    
    if(!currentServer) { alert('select a server first!'); return; }

    fetch('http://localhost:3000/api/channel/create', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token
        },
        body: JSON.stringify({ name, serverId: currentServer.id })
    })
    .then(res => res.json())
    .then(data => {
        if(data.error) alert(data.error);
        else fetchChannels(currentServer.id);
    });
}

function fetchChannels(serverId) {
    fetch(`http://localhost:3000/api/channel/list/${serverId}`, {
        headers: {'Authorization': 'Bearer ' + token}
    })
    .then(res => res.json())
    .then(channels => {
        const list = document.getElementById('channelList');
        list.innerHTML = '';
        channels.forEach(channel => {
            const li = document.createElement('li');
            li.innerText = channel.name + ' (ID: ' + channel.id + ')';
            li.style.cursor = 'pointer';
            li.onclick = () => enterChannel(channel);
            list.appendChild(li);
        });

        document.getElementById('createChannelDiv').style.display = 'block';
    });
}

function enterChannel(channel) {
    currentChannel = channel;

    document.getElementById('channelView').style.display = 'block';
    document.getElementById('currentChannelName').innerText = channel.name;
    
    fetchMessages();
}

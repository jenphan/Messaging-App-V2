// frontend/js/message.js - handles sending and fetching messages

function sendMessage() {
    if(!currentChannel) { alert('select a channel first!'); return; }

    const content = document.getElementById('messageContent').value;

    fetch('http://localhost:3000/api/message/send', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token
        },
        body: JSON.stringify({ channelId: currentChannel.id, content })
    })
    .then(res => res.json())
    .then(data => {
        if(data.error) alert(data.error);
        else {
            document.getElementById('messageContent').value = '';
            fetchMessages();
        }
    });
}

function fetchMessages() {
    if(!currentChannel) return;

    fetch(`http://localhost:3000/api/message/channel/${currentChannel.id}`, {
        headers: { 'Authorization': 'Bearer ' + token }
    })
    .then(res => res.json())
    .then(messages => {
        const list = document.getElementById('messageList');
        list.innerHTML = '';
        messages.forEach(msg => {
            const li = document.createElement('li');
            li.innerText = `[${msg.createdAt}] ${msg.displayName}: ${msg.content}`;
            list.appendChild(li);
        });
    });
}

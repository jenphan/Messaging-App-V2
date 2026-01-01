window.$ = id => document.getElementById(id);

window.token = '';
window.username = '';
window.currentServer = null;
window.currentChannel = null;

window.apiFetch = async (url, options = {}) => {
    const res = await fetch(url, {
        ...options,
        headers: {
            ...(options.headers || {}),
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token 
        }
    });

    return res.json();
}

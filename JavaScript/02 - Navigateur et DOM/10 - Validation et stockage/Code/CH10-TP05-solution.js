const ul = document.querySelector('#liste');
const message = document.querySelector('#message');
let notes = [];
try {
    const data = JSON.parse(localStorage.getItem('js-lot04-notes') ?? '[]');
    if (Array.isArray(data))
        notes = data.filter(n => typeof n === 'string' && n.trim().length > 0 && n.length < 60);
}
catch {
    message.textContent = 'Données locales illisibles.';
}
for (const note of notes) {
    const li = document.createElement('li');
    li.textContent = note;
    ul.append(li);
}
message.textContent = `${notes.length} note(s) retenue(s).`;

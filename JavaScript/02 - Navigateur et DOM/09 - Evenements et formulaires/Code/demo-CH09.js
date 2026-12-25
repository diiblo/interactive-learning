let articles = ['Stylo'];
const form = document.querySelector('#demo-form');
const input = document.querySelector('#demo-input');
const ul = document.querySelector('#demo-liste');
function rendre() {
  ul.replaceChildren();
  articles.forEach((nom, id) => {
    const li = document.createElement('li');
    const span = document.createElement('span'); span.textContent = nom + ' ';
    const btn = document.createElement('button'); btn.type = 'button'; btn.dataset.id = String(id); btn.textContent = 'Retirer';
    li.append(span, btn); ul.append(li);
  });
}
form.addEventListener('submit', (event) => { event.preventDefault(); const n = input.value.trim(); if (!n) return; articles.push(n); input.value = ''; rendre(); });
ul.addEventListener('click', (event) => { const btn = event.target.closest('button[data-id]'); if (!btn) return; articles.splice(Number(btn.dataset.id), 1); rendre(); });
rendre();

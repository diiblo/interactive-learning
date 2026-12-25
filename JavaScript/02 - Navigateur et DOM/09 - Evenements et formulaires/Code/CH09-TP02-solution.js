const nom = document.querySelector('#nom');
 const apercu = document.querySelector('#apercu');
 nom.addEventListener('input', () => {
   const valeur = nom.value.trim();
   apercu.textContent = valeur ? `Bonjour, ${valeur} !` : 'Bonjour !';
 });

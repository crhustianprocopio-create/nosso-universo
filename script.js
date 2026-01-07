const estrelas = document.querySelector('.estrelas');

for (let i = 0; i < 120; i++) {
  const estrela = document.createElement('div');
  estrela.style.position = 'absolute';
  estrela.style.width = '2px';
  estrela.style.height = '2px';
  estrela.style.background = 'white';
  estrela.style.top = Math.random() * 100 + '%';
  estrela.style.left = Math.random() * 100 + '%';
  estrela.style.opacity = Math.random();
  estrela.style.animation = `piscar ${Math.random() * 3 + 2}s infinite alternate`;
  estrelas.appendChild(estrela);
}

const style = document.createElement('style');
style.innerHTML = `
@keyframes piscar {
  from { opacity: 0.2; }
  to { opacity: 1; }
}`;
document.head.appendChild(style);
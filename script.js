const board = document.getElementById('board');
const currentCall = document.getElementById('currentCall');
const restartBtn = document.getElementById('restartBtn');
const themeToggle = document.getElementById('themeToggle');

let called = new Set();

const columns = {
  B: Array.from({ length: 15 }, (_, i) => i + 1),
  I: Array.from({ length: 15 }, (_, i) => i + 16),
  N: Array.from({ length: 15 }, (_, i) => i + 31),
  G: Array.from({ length: 15 }, (_, i) => i + 46),
  O: Array.from({ length: 15 }, (_, i) => i + 61),
};

function createBoard() {
  board.innerHTML = '';
  let delay = 0; // Variável para o atraso da animação

  for (const [letter, numbers] of Object.entries(columns)) {
    const row = document.createElement('div');
    row.className = 'row';

    const label = document.createElement('div');
    label.className = 'label';
    label.textContent = letter;
    row.appendChild(label);

    numbers.forEach(num => {
      const cell = document.createElement('div');
      cell.className = 'cell';
      cell.id = `cell-${num}`;
      cell.textContent = num;

      cell.addEventListener('click', () => handleCellClick(cell, letter, num));
      row.appendChild(cell);
      
      // Adiciona a classe de animação de entrada com um pequeno atraso crescente
      cell.classList.add('cell-on-load');
      cell.style.animationDelay = `${delay}s`;
      delay += 0.02; // Aumenta o atraso para a próxima célula
    });

    board.appendChild(row);
  }
}

function handleCellClick(cell, letter, num) {
  // Remove a classe de animação de qualquer outra célula que a tenha
  const animatedCell = document.querySelector('.cell-animation');
  if (animatedCell) {
    animatedCell.classList.remove('cell-animation');
  }

  if (called.has(num)) {
    called.delete(num);
    cell.classList.remove('called');
    currentCall.textContent = '—';
  } else {
    called.add(num);
    cell.classList.add('called');
    
    // Adiciona a classe que ativa a animação 'pulse-glow'
    cell.classList.add('cell-animation');

    // Animação do Número Atual
    currentCall.textContent = `${letter} ${num}`;
    currentCall.classList.add('new-call-animation');
  }
}

// Listener para remover a classe de animação do número atual
// Isso garante que a animação possa acontecer de novo na próxima chamada.
currentCall.addEventListener('animationend', () => {
    currentCall.classList.remove('new-call-animation');
});


// Lógica do botão de reiniciar com animação
restartBtn.addEventListener('click', () => {
  // Limpa o placar e o controle lógico imediatamente
  currentCall.textContent = '—';
  called.clear();

  // Seleciona APENAS as células que foram chamadas
  const calledCells = document.querySelectorAll('.cell.called');
  let delay = 0;

  // Itera sobre elas para aplicar a animação de saída em cascata
  calledCells.forEach(cell => {
    cell.classList.add('cell-reset-animation');
    cell.style.animationDelay = `${delay}s`;
    delay += 0.02;

    // Adiciona um listener que só roda UMA VEZ por célula,
    // para limpar as classes DEPOIS que a animação de reset acabar.
    cell.addEventListener('animationend', () => {
        // Remove todas as classes de estado e animação
        cell.classList.remove('called', 'cell-animation', 'cell-reset-animation');
        // Limpa o delay para não afetar futuras animações
        cell.style.animationDelay = '';
    }, { once: true }); // { once: true } faz o listener se auto-remover após o uso
  });
});

// Seu código de tema continua o mesmo
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  const isLight = document.body.classList.contains('light');
  themeToggle.textContent = isLight ? '☀️' : '🌙';
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

window.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    document.body.classList.add('light');
    themeToggle.textContent = '☀️';
  }
});

createBoard();
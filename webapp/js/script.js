document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('entryForm');
  const input = document.getElementById('nameInput');
  const listEl = document.getElementById('list');
  const countEl = document.getElementById('count');
  const drawBtn = document.getElementById('drawBtn');
  const clearBtn = document.getElementById('clearBtn');
  const resultEl = document.getElementById('result');

  let participants = [];

  function render() {
    listEl.innerHTML = '';
    participants.forEach((name, i) => {
      const li = document.createElement('li');
      li.textContent = name;
      const remove = document.createElement('button');
      remove.textContent = '✕';
      remove.title = 'Remove';
      remove.addEventListener('click', () => {
        participants.splice(i, 1);
        render();
      });
      li.appendChild(remove);
      listEl.appendChild(li);
    });
    countEl.textContent = `(${participants.length})`;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = input.value.trim();
    if (!name) return;
    participants.push(name);
    input.value = '';
    input.focus();
    render();
  });

  drawBtn.addEventListener('click', () => {
    resultEl.textContent = '';
    if (participants.length === 0) {
      resultEl.textContent = 'Add at least one participant.';
      return;
    }
    const idx = Math.floor(Math.random() * participants.length);
    const winner = participants[idx];
    // Highlight winner in list
    Array.from(listEl.children).forEach(li => li.classList.remove('winner'));
    const winnerLi = Array.from(listEl.children)[idx];
    if (winnerLi) winnerLi.classList.add('winner');
    resultEl.textContent = `🎉 Winner: ${winner}`;
  });

  clearBtn.addEventListener('click', () => {
    participants = [];
    render();
    resultEl.textContent = '';
  });

  // initial render
  render();
});
const button = document.querySelector('#showMore');
const moreText = document.querySelector('#moreText');

if (button && moreText) {
  button.addEventListener('click', () => {
    moreText.classList.toggle('d-none');
    button.textContent = moreText.classList.contains('d-none')
      ? 'Подробнее'
      : 'Скрыть';
  });
}

const themeBtn = document.querySelector('#theme');

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    themeBtn.textContent = document.body.classList.contains('dark-theme')
      ? 'Светлая тема'
      : 'Тёмная тема';
  });
}

const feedbackForm = document.querySelector('#feedbackForm');

if (feedbackForm) {
  feedbackForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const formData = Object.fromEntries(new FormData(event.target));

    if (!formData.name || !formData.email.includes('@') || !formData.comment) {
      document.querySelector('#result').textContent = 'Заполни все поля и проверь email';
      return;
    }

    await sendFeedback(formData);
  });
}


async function sendFeedback(formData) {
  const response = await fetch('/api/feedback', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(formData)
  });

  const result = await response.json();
  document.querySelector('#result').textContent = result.message;
  loadFeedback();
}

async function loadFeedback() {
  const list = document.querySelector('#feedbackList');
  if (!list) return;

  const response = await fetch('/api/feedback');
  const items = await response.json();

  list.innerHTML = items
    .map(item => '<li>' + item.name + ': ' + item.comment + '</li>')
    .join('');
}

loadFeedback();


const projects = [
  { title: 'Открытый мир', tech: 'Реалистичная Богемия XV века: города, замки и леса' },
  { title: 'Боевая система', tech: 'Историческое фехтование, арбалеты и раннее огнестрельное оружие' }
];

const list = document.querySelector('#projects');

if (list) {
  list.innerHTML = projects.map(project => `
    <div class="col-12 col-md-6">
      <article class="card p-3 shadow-sm">
        <h3>${project.title}</h3>
        <p>${project.tech}</p>
      </article>
    </div>
  `).join('');
}

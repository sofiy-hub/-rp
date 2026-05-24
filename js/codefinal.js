document.addEventListener('DOMContentLoaded', () => {


    const coinsContainer = document.querySelector('.coins');
    if (coinsContainer) {
        coinsContainer.addEventListener('wheel', (event) => {
            if (event.deltaY !== 0) { 
                event.preventDefault(); 
                coinsContainer.scrollLeft += event.deltaY + event.deltaX; 
            }
        });
    }
});



   /*const feedbacksContainer = document.querySelector('.feedbacks');
    if (feedbacksContainer) {
        feedbacksContainer.addEventListener('wheel', (event) => {
            if (event.deltaY !== 0) {
                event.preventDefault();
                feedbacksContainer.scrollLeft += event.deltaY + event.deltaX;
            }
        });
*/

document.addEventListener('DOMContentLoaded', () => {
    const ACCORDION = true;
    const faqContainer = document.querySelector('.questions .faqtexts');
    if (!faqContainer) return;
    const items = faqContainer.querySelectorAll('.faqtexts01 > div, .faqtexts02 > div');

    items.forEach(item => {
        const question = item.querySelector('.textcontent01, .textcontent03');
        const answer = item.querySelector('.textcontent02');
        const iconImg = item.querySelector('.iconfaq img, .iconfaq02 img');
    if (answer) {
        answer.style.overflow = 'hidden';
        answer.style.maxHeight = '0';
        answer.style.transition = 'max-height 0.28s ease';
        answer.setAttribute('aria-hidden', 'true');
    }
    if (!question) return;
    question.tabIndex = 0;
    question.setAttribute('role', 'button');
    question.setAttribute('aria-expanded', 'false');
    question.addEventListener('click', toggle);
    question.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
    }
    });
    if (iconImg) {
      iconImg.style.cursor = 'pointer';
      iconImg.addEventListener('click', (e) => { e.stopPropagation(); toggle(); });
    }
    function toggle() {
      const isOpen = question.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        close();
      } else {
        if (ACCORDION) {
          items.forEach(it => { if (it !== item) closeItem(it); });
        }
        open();
      }
    }
    function open() {
      if (answer) {
        answer.style.maxHeight = answer.scrollHeight + 'px';
        answer.setAttribute('aria-hidden', 'false');
      }
      question.setAttribute('aria-expanded', 'true');
      item.classList.add('open');
      if (iconImg) {
        if (iconImg.dataset.srcOpen) iconImg.src = iconImg.dataset.srcOpen;
        const iconWrap = iconImg.parentElement;
        if (iconWrap) iconWrap.classList.add('open');
      }
    }
    function close() {
      if (answer) {
        answer.style.maxHeight = '0';
        answer.setAttribute('aria-hidden', 'true');
      }
      question.setAttribute('aria-expanded', 'false');
      item.classList.remove('open');

      if (iconImg) {
        if (iconImg.dataset.srcClosed) iconImg.src = iconImg.dataset.srcClosed;
        const iconWrap = iconImg.parentElement;
        if (iconWrap) iconWrap.classList.remove('open');
      }
    }
  });
  function closeItem(it) {
    const q = it.querySelector('.textcontent01, .textcontent03');
    const a = it.querySelector('.textcontent02');
    const ic = it.querySelector('.iconfaq img, .iconfaq02 img');
    if (a) a.style.maxHeight = '0';
    if (q) q.setAttribute('aria-expanded', 'false');
    if (ic) {
      if (ic.dataset.srcClosed) ic.src = ic.dataset.srcClosed;
      const wrap = ic.parentElement;
      if (wrap) wrap.classList.remove('open');
    }
    it.classList.remove('open');
  }
});


//REGISTER
async function hashHex(str) {
  const enc = new TextEncoder();
  const data = enc.encode(str);
  const buf = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,'0')).join('');
}

document.addEventListener('DOMContentLoaded', () => {
    const overlay = document.getElementById('modal-overlay');
    const loginModal = document.getElementById('login-modal');
    const registerModal = document.getElementById('register-modal');
    const loginBtn = document.querySelector('.button01');
    const signupBtn = document.querySelector('.button02');
    const modals = [loginModal, registerModal];

  function openModal(modal) {
    if (!modal) return;
    modals.forEach(m => { m.classList.remove('open'); m.style.display = 'none'; });
    overlay.classList.add('open'); overlay.setAttribute('aria-hidden','false');
    modal.style.display = 'block';
    requestAnimationFrame(()=> modal.classList.add('open'));
    const first = modal.querySelector('input');
    if (first) first.focus();
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    overlay.classList.remove('open'); overlay.setAttribute('aria-hidden','true');
    modals.forEach(m => { m.classList.remove('open'); m.style.display = 'none'; });
    document.body.style.overflow = '';
  }

  if (loginBtn) loginBtn.addEventListener('click', (e) => { e.preventDefault(); openModal(loginModal); });
  if (signupBtn) signupBtn.addEventListener('click', (e) => { e.preventDefault(); openModal(registerModal); });

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) { closeModal(); return; }
    if (e.target.matches('[data-close]')) { closeModal(); return; }
    if (e.target.matches('[data-switch]')) {
      const target = e.target.dataset.switch;
      if (target === 'login') openModal(loginModal);
      else if (target === 'register') openModal(registerModal);
    }
  });

  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  async function registerUser(email, password) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find(u => u.email === email)) throw new Error('Пользователь с таким email уже существует');
    const pwdHash = await hashHex(password);
    users.push({ email, pwdHash, createdAt: Date.now() });
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify({ email }));
  }

  async function loginUser(email, password) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email);
    if (!user) throw new Error('Пользователь не найден');
    const h = await hashHex(password);
    if (h !== user.pwdHash) throw new Error('Неверный пароль');
    localStorage.setItem('currentUser', JSON.stringify({ email }));
  }

  function showFormMessage(form, text, type='info') {
    const msg = form.querySelector('.form-message');
    if (!msg) return;
    msg.textContent = text;
    msg.className = 'form-message ' + type;
  }

  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');

  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = loginForm.email.value.trim();
      const password = loginForm.password.value;
      try {
        showFormMessage(loginForm, 'Входим...', 'info');
        await loginUser(email, password);
        showFormMessage(loginForm, 'Успешный вход', 'success');
        setTimeout(closeModal, 400);
        loginForm.reset();
      } catch (err) {
        showFormMessage(loginForm, err.message || 'Ошибка', 'error');
      }
    });
  }

if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = registerForm.email.value.trim();
    const password = registerForm.password.value;
    const confirm = registerForm.passwordConfirm.value;
    if (password !== confirm) {
        showFormMessage(registerForm, 'Пароли не совпадают', 'error'); return;
    }
    try {
        showFormMessage(registerForm, 'Регистрируем...', 'info');
        await registerUser(email, password);
        showFormMessage(registerForm, 'Регистрация успешна', 'success');
        setTimeout(closeModal, 500);
        registerForm.reset();
    } catch (err) {
        showFormMessage(registerForm, err.message || 'Ошибка', 'error');
    }
    });
  }
});

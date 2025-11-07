const sampleTweets = [
  { id:1, author:"Alice", handle:"@alice", time:"2h", text:"Just built a Tweet clone! 🚀", likes:12, replies:2, retweets:1 },
  { id:2, author:"Bob", handle:"@bob", time:"4h", text:"Frontend styling is my cardio.", likes:5, replies:0, retweets:0 }
];

const timeline = document.getElementById('timeline');
const charCount = document.getElementById('charCount');
const tweetInput = document.getElementById('tweetInput');
const postTweetBtn = document.getElementById('postTweetBtn');
const darkToggle = document.getElementById('darkToggle');

function renderTimeline(){
  timeline.innerHTML = '';
  sampleTweets.slice().reverse().forEach(t => {
    const li = document.createElement('li');
    li.className = 'tweet';
    li.innerHTML = `
      <div class="avatar-placeholder" style="width:48px;height:48px;border-radius:50%;background:linear-gradient(45deg,#ddd,#ccc)"></div>
      <div class="content">
        <div class="meta"><strong>${t.author}</strong> <span class="muted">${t.handle} • ${t.time}</span></div>
        <div class="text">${escapeHtml(t.text)}</div>
        <div class="actions" style="margin-top:8px;color:var(--muted);font-size:13px">${t.replies} 💬  ${t.retweets} 🔁  ${t.likes} ❤️</div>
      </div>
    `;
    timeline.appendChild(li);
  });
}

function escapeHtml(s){
  return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
}

tweetInput.addEventListener('input', () => {
  const rem = 280 - tweetInput.value.length;
  charCount.textContent = rem;
  charCount.style.color = rem < 30 ? 'orange' : '';
  postTweetBtn.disabled = rem < 0 || tweetInput.value.trim().length === 0;
});

postTweetBtn.addEventListener('click', () => {
  const text = tweetInput.value.trim();
  if(!text) return;
  sampleTweets.push({ id:Date.now(), author:"You", handle:"@you", time:"now", text, likes:0, replies:0, retweets:0 });
  tweetInput.value='';
  charCount.textContent = 280;
  renderTimeline();
});

// Dark mode
const THEME_KEY = 'fakeTwitterTheme';
function applyTheme(theme){
  if(theme==='dark') document.documentElement.setAttribute('data-theme','dark');
  else document.documentElement.removeAttribute('data-theme');
  darkToggle.setAttribute('aria-pressed', theme==='dark');
}
darkToggle.addEventListener('click', ()=>{
  const current = localStorage.getItem(THEME_KEY)||'light';
  const next = current==='dark'?'light':'dark';
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
});
applyTheme(localStorage.getItem(THEME_KEY)||'light');

renderTimeline();

// Login modal
const loginBtn = document.getElementById('loginBtn');
const loginModal = document.getElementById('loginModal');
const closeLogin = document.getElementById('closeLogin');
const loginForm = document.getElementById('loginForm');

loginBtn.addEventListener('click', ()=> openModal(loginModal));
closeLogin.addEventListener('click', ()=> closeModal(loginModal));
loginForm.addEventListener('submit', (e)=>{
  e.preventDefault();
  const username = loginForm.username.value.trim();
  setUser(username || 'Guest');
  closeModal(loginModal);
});
function setUser(name){
  document.querySelector('.profile-card strong').textContent = name;
  loginBtn.textContent = 'Profile';
}

// Tweet modal
const tweetModal = document.getElementById('tweetModal');
const openTweetModalBtn = document.getElementById('openTweetModal');
const closeTweetModal = document.getElementById('closeTweetModal');
const modalTweetText = document.getElementById('modalTweetText');
const modalChars = document.getElementById('modalChars');
const modalPost = document.getElementById('modalPost');

openTweetModalBtn.addEventListener('click', ()=> openModal(tweetModal));
closeTweetModal.addEventListener('click', ()=> closeModal(tweetModal));
modalTweetText.addEventListener('input', ()=> modalChars.textContent = 280 - modalTweetText.value.length);
modalPost.addEventListener('click', ()=>{
  const text = modalTweetText.value.trim();
  if(!text) return;
  sampleTweets.push({ id:Date.now(), author:"You", handle:"@you", time:"now", text, likes:0, replies:0, retweets:0 });
  modalTweetText.value='';
  modalChars.textContent = 280;
  closeModal(tweetModal);
  renderTimeline();
});

// Burger menu & overlay
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const menuOverlay = document.getElementById('menuOverlay');

function openSidebar(){ sidebar.classList.add('open'); menuOverlay.style.display='block'; }
function closeSidebar(){ sidebar.classList.remove('open'); menuOverlay.style.display='none'; }

menuToggle.addEventListener('click', ()=>{
  sidebar.classList.contains('open')?closeSidebar():openSidebar();
});
menuOverlay.addEventListener('click', closeSidebar);

// Utilities
function openModal(el){ el.setAttribute('aria-hidden','false'); el.querySelector('input,textarea,button')?.focus(); }
function closeModal(el){ el.setAttribute('aria-hidden','true'); }

document.addEventListener('keydown', (e)=>{
  if(e.key==='Escape'){
    closeSidebar();
    [loginModal, tweetModal].forEach(m=>closeModal(m));
  }
});

// ══════════════════════════════════
//  CONFIG
// ══════════════════════════════════
const SECRET_PASSWORD = 'amira';
const START_DATE = new Date('2024-11-06T00:00:00');

// ══════════════════════════════════
//  PETALS (lock page)
// ══════════════════════════════════
(function(){
  const c = document.getElementById('petalsContainer');
  if(!c) return;
  const colors = ['#C9A96E','#E8C8C0','#A8B89A','#fff'];
  for(let i=0;i<30;i++){
    const p = document.createElement('div');
    p.className='petal';
    p.style.cssText=`
      left:${Math.random()*100}%;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      width:${8+Math.random()*10}px;
      height:${12+Math.random()*16}px;
      animation-duration:${5+Math.random()*8}s;
      animation-delay:${Math.random()*6}s;
    `;
    c.appendChild(p);
  }
})();

// ══════════════════════════════════
//  FLOATING HEARTS
// ══════════════════════════════════
(function(){
  const c = document.getElementById('heartsContainer');
  if(!c) return;
  const emojis=['❤️','💕','💗','🌸','💖'];
  for(let i=0;i<20;i++){
    const h = document.createElement('div');
    h.className='heart-float';
    h.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    h.style.cssText=`
      left:${Math.random()*100}%;
      font-size:${14+Math.random()*20}px;
      animation-duration:${8+Math.random()*12}s;
      animation-delay:${Math.random()*10}s;
    `;
    c.appendChild(h);
  }
})();

// ══════════════════════════════════
//  PASSWORD
// ══════════════════════════════════
function checkPassword(){
  const input = document.getElementById('passwordInput');
  const err = document.getElementById('lockError');
  if(!input || !err) return;
  
  const val = input.value.trim().toLowerCase();
  if(val === SECRET_PASSWORD){
    document.getElementById('page-lock').classList.remove('active');
    document.getElementById('main-site').classList.add('active');
    startMusic();
  } else {
    err.textContent = '❌ الكلمة مش صح.. جربي تاني 🥺';
    input.value='';
    setTimeout(()=>{ err.textContent=''; }, 3000);
  }
}

// ══════════════════════════════════
//  MUSIC
// ══════════════════════════════════
const audio = document.getElementById('bgMusic');
let playing = false;

function startMusic(){
  if(!audio) return;
  audio.play().then(()=>{ playing=true; updateMusicUI(); }).catch(()=>{});
}
function toggleMusic(){
  if(!audio) return;
  if(playing){ audio.pause(); playing=false; }
  else       { audio.play(); playing=true; }
  updateMusicUI();
}
function updateMusicUI(){
  const bar = document.getElementById('music-bar');
  const icon = document.getElementById('music-icon');
  const label = document.getElementById('music-label');
  if(!bar || !icon || !label) return;
  
  if(playing){
    bar.classList.remove('paused');
    icon.textContent='🎵';
    label.textContent='زي م انت - pause';
  } else {
    bar.classList.add('paused');
    icon.textContent='🎶';
    label.textContent='زي م انت - resume';
  }
}

// ══════════════════════════════════
//  NAV
// ══════════════════════════════════
function showSection(id, btn){
  document.querySelectorAll('#main-site .page').forEach(p=>p.classList.remove('active'));
  const page = document.getElementById(id);
  if(page) page.classList.add('active');
  document.querySelectorAll('nav button').forEach(b=>b.classList.remove('active-nav'));
  if(btn) btn.classList.add('active-nav');
}

// ══════════════════════════════════
//  COUNTDOWN - عداد تصاعدي من 6 نوفمبر 2024
// ══════════════════════════════════
function updateCountdown() {
    // التأكد من وجود العناصر
    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minsEl = document.getElementById('cd-mins');
    const secsEl = document.getElementById('cd-secs');
    
    if (!daysEl || !hoursEl || !minsEl || !secsEl) {
        console.log('⚠️ عناصر العداد مش موجودة');
        return;
    }

    const now = new Date();
    const diff = now - START_DATE;

    // لو التاريخ لسه مجاش
    if (diff < 0) {
        daysEl.textContent = '0';
        hoursEl.textContent = '00';
        minsEl.textContent = '00';
        secsEl.textContent = '00';
        return;
    }

    // حساب الأيام والساعات والدقائق والثواني
    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    // عرض الأرقام
    daysEl.textContent = days;
    hoursEl.textContent = String(hours).padStart(2, '0');
    minsEl.textContent = String(minutes).padStart(2, '0');
    secsEl.textContent = String(seconds).padStart(2, '0');
    
    // تحديث رسالة الحب
    updateLoveMessage();
}

// رسالة تعبر عن المدة
function updateLoveMessage() {
    const daysEl = document.getElementById('cd-days');
    const msg = document.querySelector('.count-poem');
    if (!daysEl || !msg) return;
    
    const days = parseInt(daysEl.textContent);
    if (isNaN(days)) {
        return;
    }
    
    if (days >= 365) {
        const years = Math.floor(days / 365);
        const remainingDays = days % 365;
        
    } else if (days >= 30) {
        const months = Math.floor(days / 30);
        const remainingDays = days % 30;
    } else if (days > 0) {

    } else {

    }
}

// تشغيل العداد
console.log('🔄 بدء العداد...');
updateCountdown();

// إلغاء أي interval قديم
if (window.countdownInterval) {
    clearInterval(window.countdownInterval);
}

// بدء interval جديد
window.countdownInterval = setInterval(updateCountdown, 1000);
console.log('✅ العداد شغال من 6 نوفمبر 2024');

// ══════════════════════════════════
//  REPLIES  (localStorage)
// ══════════════════════════════════
function loadReplies(){
  const replies = JSON.parse(localStorage.getItem('amira_replies')||'[]');
  const list = document.getElementById('replyList');
  if(!list) return;
  list.innerHTML = '';
  replies.forEach((r, i)=>{
    const div = document.createElement('div');
    div.className = 'reply-item';
    div.innerHTML = `
      <button class="reply-delete" onclick="deleteReply(${i})">✕</button>
      <div>${r.text}</div>
      <div class="reply-meta">أميرة — ${r.date}</div>
    `;
    list.appendChild(div);
  });
}
function addReply(){
  const val = document.getElementById('replyInput');
  if(!val) return;
  const text = val.value.trim();
  if(!text) return;
  const replies = JSON.parse(localStorage.getItem('amira_replies')||'[]');
  replies.push({ text: text, date: new Date().toLocaleDateString('ar-EG') });
  localStorage.setItem('amira_replies', JSON.stringify(replies));
  val.value='';
  loadReplies();
}
function deleteReply(i){
  const replies = JSON.parse(localStorage.getItem('amira_replies')||'[]');
  replies.splice(i,1);
  localStorage.setItem('amira_replies', JSON.stringify(replies));
  loadReplies();
}
loadReplies();

// ══════════════════════════════════
//  PHOTOS (localStorage)
// ══════════════════════════════════
function loadPhotos(){
  const photos = JSON.parse(localStorage.getItem('amira_photos')||'[]');
  const grid = document.getElementById('photosGrid');
  const empty = document.getElementById('emptyMsg');
  if(!grid) return;
  grid.innerHTML='';
  if(photos.length===0){
    if(empty) grid.appendChild(empty);
    return;
  }
  photos.forEach((p,i)=>{
    const item = document.createElement('div');
    item.className='photo-item';
    item.innerHTML=`
      <img src="${p.src}" alt="ذكرى" onclick="openLightbox('${p.src}')">
      <div class="photo-caption">${p.date} 💕</div>
      <button class="photo-delete" onclick="deletePhoto(event,${i})">✕</button>
    `;
    grid.appendChild(item);
  });
}

function handlePhotos(input){
  if(!input || !input.files) return;
  const files = Array.from(input.files);
  const photos = JSON.parse(localStorage.getItem('amira_photos')||'[]');
  let loaded = 0;
  files.forEach(file=>{
    const reader = new FileReader();
    reader.onload = e=>{
      photos.push({ src: e.target.result, date: new Date().toLocaleDateString('ar-EG') });
      loaded++;
      if(loaded===files.length){
        localStorage.setItem('amira_photos', JSON.stringify(photos));
        loadPhotos();
      }
    };
    reader.readAsDataURL(file);
  });
  input.value='';
}

function deletePhoto(e, i){
  e.stopPropagation();
  const photos = JSON.parse(localStorage.getItem('amira_photos')||'[]');
  photos.splice(i,1);
  localStorage.setItem('amira_photos', JSON.stringify(photos));
  loadPhotos();
}

function openLightbox(src){
  const img = document.getElementById('lightbox-img');
  const lb = document.getElementById('lightbox');
  if(!img || !lb) return;
  img.src = src;
  lb.classList.add('open');
}
function closeLightbox(){
  const lb = document.getElementById('lightbox');
  if(!lb) return;
  lb.classList.remove('open');
}

const lightbox = document.getElementById('lightbox');
if(lightbox){
  lightbox.addEventListener('click', function(e){
    if(e.target===this) closeLightbox();
  });
}

loadPhotos();

console.log('🚀 الموقع شغال 100%');
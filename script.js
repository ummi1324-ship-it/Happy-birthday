const intro = document.getElementById('introScreen');
const main = document.getElementById('mainContent');
const countdownNumber = document.getElementById('countdownNumber');
const enterButton = document.getElementById('enterButton');
let count = 3;
const countTimer = setInterval(() => {
  count -= 1;
  if (count > 0) countdownNumber.textContent = count;
  else {
    countdownNumber.textContent = '♡';
    clearInterval(countTimer);
    enterButton.classList.add('ready');
  }
}, 850);

function enterSite() {
  intro.classList.add('hide');
  main.classList.remove('d-none');
  document.body.style.overflow = 'auto';
  startFloating();
  setTimeout(() => intro.remove(), 900);
}
enterButton.addEventListener('click', enterSite);
document.body.style.overflow = 'hidden';

const giftButton = document.getElementById('giftButton');
const giftReveal = document.getElementById('giftReveal');
giftButton.addEventListener('click', () => {
  giftReveal.classList.toggle('show');
  giftButton.querySelector('.gift-box').textContent = giftReveal.classList.contains('show') ? '💝' : '🎁';
  if (giftReveal.classList.contains('show')) burst(window.innerWidth/2, window.innerHeight*.55, 75);
});

const cakeStage = document.getElementById('cakeStage');
document.getElementById('blowButton').addEventListener('click', () => {
  cakeStage.classList.add('blown');
  document.getElementById('wishMessage').textContent = 'Wish sent to the universe. May it find its way to you. ✨';
  burst(window.innerWidth*.7, window.innerHeight*.55, 95);
});

function startFloating() {
  const layer = document.getElementById('floatingLayer');
  const symbols = ['♡','✧','✿','✦','🌸'];
  setInterval(() => {
    const el = document.createElement('span');
    el.className = 'floaty';
    el.textContent = symbols[Math.floor(Math.random()*symbols.length)];
    el.style.left = Math.random()*100 + 'vw';
    el.style.fontSize = (12 + Math.random()*19) + 'px';
    el.style.animationDuration = (8 + Math.random()*8) + 's';
    layer.appendChild(el);
    setTimeout(() => el.remove(), 17000);
  }, 700);
}

// Lightweight confetti / firework canvas
const canvas = document.getElementById('celebrationCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
function resizeCanvas(){canvas.width=window.innerWidth*devicePixelRatio;canvas.height=window.innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0)}
resizeCanvas(); window.addEventListener('resize',resizeCanvas);
function burst(x,y,n=70){
  const colors=['#f3a9c8','#d5b8ee','#ffe3a8','#ffffff','#c5d9ef'];
  for(let i=0;i<n;i++){
    const a=Math.random()*Math.PI*2, speed=2+Math.random()*5;
    particles.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed-1.5,life:65+Math.random()*35,color:colors[Math.floor(Math.random()*colors.length)],size:2+Math.random()*4,rotation:Math.random()*6});
  }
}
function animateParticles(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particles=particles.filter(p=>p.life>0);
  for(const p of particles){
    p.x+=p.vx;p.y+=p.vy;p.vy+=.045;p.vx*=.99;p.life--;
    ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rotation);ctx.globalAlpha=Math.min(1,p.life/35);
    ctx.fillStyle=p.color;ctx.fillRect(-p.size/2,-p.size/2,p.size,p.size*1.7);ctx.restore();
  }
  requestAnimationFrame(animateParticles);
}
animateParticles();
document.getElementById('fireworksButton').addEventListener('click',()=>{
  for(let i=0;i<5;i++) setTimeout(()=>burst(window.innerWidth*(.15+Math.random()*.7),window.innerHeight*(.2+Math.random()*.4),100),i*240);
});

// Image and video lightbox
const modal=document.getElementById('mediaModal');
const modalImage=document.getElementById('modalImage');
const modalVideo=document.getElementById('modalVideo');
function closeModal(){modal.classList.remove('open');modalImage.classList.remove('active');modalVideo.classList.remove('active');modalVideo.pause();modalVideo.removeAttribute('src');modalVideo.innerHTML='';}
document.querySelectorAll('[data-lightbox]').forEach(card=>{
  card.addEventListener('click',()=>{
    const img=card.querySelector('img');
    if(!img || !img.complete || img.naturalWidth===0) return;
    modalImage.src=card.dataset.lightbox;modalImage.classList.add('active');modal.classList.add('open');
  });
});
document.querySelectorAll('[data-video]').forEach(card=>{
  card.addEventListener('click',()=>{
    const videoPath=card.dataset.video;
    modalVideo.innerHTML=`<source src="${videoPath}" type="video/mp4">`;
    modalVideo.classList.add('active');modal.classList.add('open');modalVideo.load();
    modalVideo.play().catch(()=>{});
  });
});
document.getElementById('modalClose').addEventListener('click',closeModal);
modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});

const storyChapters = [
  {
    title: "Chapter 1: The Day I First Saw You",
    content: `
      <p>I still remember the day I first saw you. I was sitting in the
      classroom when you entered. You were there for only a few seconds,
      but somehow, I couldn't stop looking at you.</p>

      <p>I remember thinking that you were really good at studying.
      And, as usual, I wasn't a fan of being around toppers! I even
      thought you might be a little rude.</p>

      <p>But who knew that the girl I had those first impressions of
      would one day become one of the most favourite and closest people
      to my heart?</p>

      <p>Life really does surprise us in the most beautiful ways.</p>
    `
  },
  {
    title: "Chapter 2: Little Moments, Big Memories",
    content: `
      <p>I remember every little moment we laughed together. Every silly
      conversation, every joke, and every moment that made an ordinary
      day feel special.</p>

      <p>I also remember how jealous I sometimes felt—not because of
      you, but because of the people you stood and talked to.</p>

      <p>I'm sorry for sometimes thinking that I should be the only one
      who gets to talk to you. I know you have your own world and your
      own people, but I can't deny that sometimes it hurts when I see
      you getting close to others.</p>

      <p>Even when I say, "I don't care," only I know how much I
      actually care.</p>
    `
  },
  {
    title: "Chapter 3: My Favourite Person",
    content: `
      <p>Panda, I feel like the luckiest person whenever I'm around you.</p>

      <p>You have become someone so special that if I started writing
      every memory, every laugh, and every feeling, it would probably
      take hours, maybe even days.</p>

      <p>But I can't write everything here, because some feelings are
      simply too big for words. And honestly, words could never fully
      explain how special you are to me.</p>

      <p>You are not just a part of my memories. You have become one of
      the most beautiful parts of my life.</p>
    `
  },
  {
    title: "Chapter 4: A Promise From Rakshii",
    content: `
      <p>You are the person I have trusted the most. Even when you tell
      me not to trust you, I still choose to trust you.</p>

      <p>And Panda, if the whole world ever stands against you, remember
      one thing: Rakshii will always be here for you. He trusts his
      Panda, and he doesn't need the world's approval.</p>

      <p>I promise to be there for you. To listen without judging,
      to understand without questioning, and to stand beside you
      whenever you need someone.</p>

      <p>I want to be someone you can always count on—a person who
      supports you, protects your happiness, and reminds you that
      you are never alone.</p>
    `
  },
  {
    title: "Chapter 5: Happy Birthday, My Panda",
    content: `
      <p>And here we are, celebrating another beautiful year of your life.</p>

      <p>I don't know what the future has planned for us, but I hope
      life gives you endless reasons to smile. I hope you achieve
      everything your heart wishes for, and I hope you never forget
      how precious you are.</p>

      <p>Thank you for entering my life, for all the memories, for
      every laugh, and for simply being my Panda.</p>

      <p>Never forget that somewhere in this world, there is a
      Rakshii who is always cheering for his Panda.</p>

      <h3>Happy happy happy wala birthday to you, Panda! 🐼❤️</h3>
      <p>With lots of love,<br>Always your Rakshii. ♡</p>
    `
  }
];

let currentStory = 0;

const startBtn = document.getElementById("startStory");
const storyContent = document.getElementById("storyContent");
const storyPageContent = document.getElementById("storyPageContent");
const nextBtn = document.getElementById("nextStory");
const prevBtn = document.getElementById("prevStory");

function showStoryChapter() {
    storyPageContent.innerHTML = `
        <h3>${storyChapters[currentStory].title}</h3>
        ${storyChapters[currentStory].content}
    `;

    prevBtn.disabled = currentStory === 0;
    nextBtn.textContent =
        currentStory === storyChapters.length - 1
            ? "Read Again ♡"
            : "Next Chapter →";
}

startBtn.addEventListener("click", function () {
    storyContent.style.display = "block";
    currentStory = 0;
    showStoryChapter();
});

nextBtn.addEventListener("click", function () {
    if (currentStory < storyChapters.length - 1) {
        currentStory++;
    } else {
        currentStory = 0;
    }

    showStoryChapter();
});

prevBtn.addEventListener("click", function () {
    if (currentStory > 0) {
        currentStory--;
        showStoryChapter();
    }
});
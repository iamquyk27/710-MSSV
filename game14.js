const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");
const startBtn = document.getElementById("startBtn");

const icons = ["🍎","🍌","🍇","🍊","🍓","🍍","🥝","🍉"];

let level = 1;
let pairs = 4;
let firstCard = null;
let secondCard = null;
let lock = false;
let moves = 0;
let time = 0;
let timer;

const board = document.getElementById("board");
const movesText = document.getElementById("moves");
const timeText = document.getElementById("time");
const levelText = document.getElementById("level");

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const nextBtn = document.getElementById("nextBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");



/* START LEVEL */
function startLevel(){
  board.innerHTML = "";
  firstCard = secondCard = null;
  lock = false;
  moves = 0;
  time = 0;

  movesText.textContent = 0;
  timeText.textContent = 0;
  levelText.textContent = level;

  clearInterval(timer);
  timer = setInterval(()=>{
    time++;
    timeText.textContent = time;
  },1000);

  let selectedIcons = icons.slice(0,pairs);
  let cards = [...selectedIcons, ...selectedIcons];
  shuffle(cards);

  setGrid();

  cards.forEach(icon=>{
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <div class="card-inner">
        <div class="face front">?</div>
        <div class="face back">${icon}</div>
      </div>
    `;
    card.addEventListener("click",()=>flip(card,icon));
    board.appendChild(card);
  });
}

/* GRID THEO LEVEL */
function setGrid(){
  if(pairs <= 4) board.style.gridTemplateColumns="repeat(4,110px)";
  else if(pairs <= 6) board.style.gridTemplateColumns="repeat(4,110px)";
  else board.style.gridTemplateColumns="repeat(4,110px)";
}

/* SHUFFLE */
function shuffle(arr){
    for (let i=arr.length-1;i>0;i--) {
        let j=Math.floor(Math.random()*(i+1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
}

/* FLIP */
function flip(card,icon){
  if(lock || card === firstCard?.card) return;

  card.classList.add("flip");

  if(!firstCard){
    firstCard = {card,icon};
    return;
  }

  secondCard = {card,icon};
  moves++;
  movesText.textContent = moves;

  checkMatch();
}

/* CHECK */
function checkMatch(){
  if(firstCard.icon === secondCard.icon){
    firstCard = null;
    secondCard = null;

    if(document.querySelectorAll(".flip").length === pairs*2){
      finishLevel();
    }
  }else{
    lock = true;
    setTimeout(()=>{
      firstCard.card.classList.remove("flip");
      secondCard.card.classList.remove("flip");
      firstCard = secondCard = null;
      lock = false;
    },800);
  }
}

/* FINISH */
function finishLevel(){
  clearInterval(timer);

  if(level === 3){
    modalTitle.textContent = "🏆 Bạn đã phá đảo!";
    nextBtn.style.display="none";
  }else{
    modalTitle.textContent = `Hoàn thành Level ${level}!`;
    nextBtn.style.display="block";
  }

  modal.style.display="flex";
}

/* NEXT */
nextBtn.onclick = ()=>{
  modal.style.display="none";
  level++;
  pairs += 2;
  startLevel();
};
startBtn.onclick = () =>{
  startScreen.style.display = "none";
  gameScreen.style.display = "block";
  startLevel();
};
stopBtn.onclick = () =>{
  modal.style.display = "none";
  gameScreen.style.display = "none";
  startScreen.style.display = "flex";
};
resetBtn.onclick = () =>{
  startLevel();   // load lại level hiện tại
};




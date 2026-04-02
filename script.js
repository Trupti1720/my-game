// 🌻 FLOWERS (FULL SCREEN)
const bg=document.getElementById("sunflower-bg");

for(let i=0;i<15;i++){
let f=document.createElement("div");
f.className="sunflower";
f.style.left=Math.random()*window.innerWidth+"px";
f.style.top=Math.random()*window.innerHeight+"px";
bg.appendChild(f);
animateFlower(f);
}

function animateFlower(f){
setInterval(()=>{
let x=Math.random()*window.innerWidth;
let y=Math.random()*window.innerHeight;

f.style.transition="all 2s linear";
f.style.left=x+"px";
f.style.top=y+"px";
f.style.transform=`rotate(${Math.random()*360}deg)`;

},2000);
}

// 🐍 GAME
const canvas=document.getElementById("gameCanvas");
const ctx=canvas.getContext("2d");

let grid=25;

// 🔥 FIXED STABLE CANVAS (OLD STYLE)
canvas.width=700;
canvas.height=500;

let snake,dx,dy,foodX,foodY,score;
let running=false;
let hue=0,tongueTick=0,appleHue=0;

// 🏆 highscore
let highScore=localStorage.getItem("highScore")||0;
document.getElementById("highscore").textContent=highScore;

function resetHighScore(e){

// 🔥 block keyboard trigger
if(e && e.type === "keydown") return;

highScore = 0;
localStorage.setItem("highScore",0);
document.getElementById("highscore").textContent = "0";

alert("High Score Reset Done 😎");
}

function startGame(){
overlay.style.display="none";
running=true;
resetGame();
gameLoop();
document.getElementById("startBtn").innerText="Start Game";
}

function resetGame(){
snake=[{x:350,y:250},{x:325,y:250},{x:300,y:250}];
dx=25;dy=0;

score=0;
document.getElementById("score").textContent=score;

spawnFood();
}

function spawnFood(){
foodX=Math.floor(Math.random()*(canvas.width/grid))*grid;
foodY=Math.floor(Math.random()*(canvas.height/grid))*grid;
appleHue=Math.random()*360;
}

function gameOver(){
running=false;

if(score>highScore){
highScore=score;
localStorage.setItem("highScore",highScore);
document.getElementById("highscore").textContent=highScore;
celebrate();
}

overlay.style.display="flex";
title.innerText="Game Over 💀 "+score;
document.getElementById("startBtn").innerText="Restart Game ";
}

function draw(){

ctx.clearRect(0,0,canvas.width,canvas.height);

let head={x:snake[0].x+dx,y:snake[0].y+dy};
snake.unshift(head);

if(head.x<0||head.x>=canvas.width||head.y<0||head.y>=canvas.height){
gameOver();return;
}

for(let i=1;i<snake.length;i++){
if(head.x===snake[i].x&&head.y===snake[i].y){
gameOver();return;
}
}

if(head.x===foodX&&head.y===foodY){
score++;
document.getElementById("score").textContent=score;
spawnFood();
}else snake.pop();

// 🍎 3D COLOR APPLE
let cx=foodX+grid/2;
let cy=foodY+grid/2;
let r=grid/2-2;

let light=`hsl(${appleHue},100%,80%)`;
let main=`hsl(${appleHue},100%,50%)`;
let dark=`hsl(${appleHue},100%,25%)`;

ctx.fillStyle="rgba(0,0,0,0.3)";
ctx.beginPath();
ctx.ellipse(cx,cy+5,r-2,r-5,0,0,Math.PI*2);
ctx.fill();

let g=ctx.createRadialGradient(cx-6,cy-6,4,cx,cy,r);
g.addColorStop(0,light);
g.addColorStop(0.5,main);
g.addColorStop(1,dark);

ctx.fillStyle=g;
ctx.beginPath();
ctx.arc(cx,cy,r,0,Math.PI*2);
ctx.fill();

ctx.fillStyle="white";
ctx.beginPath();
ctx.arc(cx-6,cy-6,4,0,Math.PI*2);
ctx.fill();

ctx.fillStyle="#22c55e";
ctx.beginPath();
ctx.ellipse(cx+6,cy-r+5,7,3,Math.PI/4,0,Math.PI*2);
ctx.fill();

ctx.fillStyle="#5c3317";
ctx.fillRect(cx-2,cy-r-2,4,10);

// 🐍 snake
snake.forEach((p,i)=>{
ctx.beginPath();
ctx.fillStyle=`hsl(${(hue+i*10)%360},100%,50%)`;
ctx.arc(p.x+grid/2,p.y+grid/2,grid/2-3,0,Math.PI*2);
ctx.fill();
});
hue+=2;

// eyes
let x=snake[0].x,y=snake[0].y;
ctx.fillStyle="white";
ctx.beginPath();
ctx.arc(x+6,y+6,3,0,Math.PI*2);
ctx.arc(x+grid-6,y+6,3,0,Math.PI*2);
ctx.fill();

// tongue
tongueTick++;
if(tongueTick%10<5){
ctx.fillStyle="red";
ctx.fillRect(x+grid/2,y-8,2,8);
}
}

function gameLoop(){
if(!running)return;
draw();
setTimeout(gameLoop,120);
}

// 🎉 confetti
function celebrate(){
let cx=window.innerWidth/2;
let cy=window.innerHeight/2;

for(let i=0;i<100;i++){
let c=document.createElement("div");
c.className="confetti";

let angle=Math.random()*2*Math.PI;
let dist=Math.random()*300;

c.style.left=cx+"px";
c.style.top=cy+"px";
c.style.background=`hsl(${Math.random()*360},100%,50%)`;

c.animate([
{transform:"translate(0,0)",opacity:1},
{transform:`translate(${Math.cos(angle)*dist}px,${Math.sin(angle)*dist}px)`,opacity:0}
],{duration:1200});

document.body.appendChild(c);
setTimeout(()=>c.remove(),1200);
}
}

// controls
document.addEventListener("keydown",(e)=>{

// 🔥 STOP PAGE SCROLL
if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(e.key)){
e.preventDefault();
}

// start game
if((e.key==="Enter"||e.key===" ")&&!running){
startGame();
return;
}

if(!running) return;

// controls
if(e.key==="ArrowLeft"&&dx===0){dx=-grid;dy=0;}
if(e.key==="ArrowUp"&&dy===0){dx=0;dy=-grid;}
if(e.key==="ArrowRight"&&dx===0){dx=grid;dy=0;}
if(e.key==="ArrowDown"&&dy===0){dx=0;dy=grid;}

});
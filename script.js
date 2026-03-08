let complements = [

"ты самая лучшая!",
"ты самая добрая и заботливая 💖",
"пусть у тебя будет прекрасный день!",
"желаю счастья, радости и улыбок 🌸",
"ты делаешь мир лучше!",
"пусть сбудутся все твои мечты ✨",
"желаю море радости и цветов 🌷"

];

function generate() {

let name = document.getElementById("name").value;
let role = document.getElementById("role").value;

let randomText = complements[Math.floor(Math.random() * complements.length)];

let message = `С 8 марта, ${role} ${name}! ${randomText}`;

let output = document.getElementById("output");

output.innerText = message;

output.classList.add("show");

createConfetti();

}

function createConfetti() {

for (let i = 0; i < 60; i++) {

let conf = document.createElement("div");

conf.className = "confetti";

conf.style.left = Math.random() * window.innerWidth + "px";

conf.style.animationDuration = (Math.random() * 3 + 2) + "s";

document.body.appendChild(conf);

}

}
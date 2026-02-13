// --- Custom Cursor ---
const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', e => {
    cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
});

// --- Spin Wheel ---
const wheel = document.getElementById('wheel');
const ctx = wheel.getContext('2d');
const spinBtn = document.getElementById('spinBtn');
const wheelResult = document.getElementById('wheelResult');

const items = [
    'Harim Soltan', 'Aile', 'Layla', 'Shameless', 'Gossip Girl', 'Medcezir',
    'Call Me By Your Name', 'Anna'
];

const colors = ['#ff6b81','#ffe066','#6a4c93','#4ecdc4','#ff6b6b','#1a535c','#ffb400','#ff7f50'];

function drawWheel() {
    const arc = 2 * Math.PI / items.length;
    for(let i=0; i<items.length; i++){
        ctx.beginPath();
        ctx.fillStyle = colors[i % colors.length];
        ctx.moveTo(200,200);
        ctx.arc(200,200,200,i*arc,(i+1)*arc);
        ctx.fill();
        ctx.save();
        ctx.translate(200 + Math.cos(i*arc + arc/2)*120, 200 + Math.sin(i*arc + arc/2)*120);
        ctx.rotate(i*arc + arc/2 + Math.PI/2);
        ctx.fillStyle = '#000';
        ctx.font = 'bold 16px Arial';
        ctx.fillText(items[i], -ctx.measureText(items[i]).width/2, 0);
        ctx.restore();
    }
}

let spinning = false;
spinBtn.addEventListener('click', () => {
    if(spinning) return;
    spinning = true;
    let degree = Math.floor(Math.random() * 360 + 720);
    let current = 0;
    const spinInterval = setInterval(()=>{
        current += 10;
        wheel.style.transform = `rotate(${current}deg)`;
        if(current >= degree){
            clearInterval(spinInterval);
            spinning = false;
            const winnerIndex = Math.floor(((360 - (degree % 360)) / 360) * items.length) % items.length;
            wheelResult.textContent = `Tonight we watch: ${items[winnerIndex]} 🎥`;
        }
    },10);
});

drawWheel();

// --- Advanced Character Quiz ---

const advancedQuiz = [

{question:"Which Shameless character do you see yourself in?",
options:["fiona","carl","veronica"],
guess:"fiona"},

{question:"wich character fits me the most",
options:["frank","steve","kevin"],
guess:"frank"},

{question:"Which Aile character are you?",
options:["devin","seher","yagmur"],
guess:"seher"},

{question:"Which Aile character am I?",
options:["aslan","cihan","eko"],
guess:"cihan"},

{question:"Which Layla character are you?",
options:["leyla","nur","guzide"],
guess:"leyla"},

{question:"Which Layla character am I?",
options:["mali","civan","tufo"],
guess:"mali"},

{question:"Which Harim Soltan character are you?",
options:["huyam","huyam","huyam"],
guess:"huyam"},

{question:"Which Harim Soltan character am I?",
options:["slimen","leo","balibey"],
guess:"leo",
comment:"lee mafamech sonbol agha"},

{question:"Which Stranger Things character are you?",
options:["dustin","robin","nancy"],
guess:"dustin"},

{question:"Which Stranger Things character am I?",
options:["billy","lucas","jim"],
guess:"jim"}

];

let qIndex = 0;
let answers = [];
let matchScore = 0;

const quizContainer = document.getElementById("quiz-container");
const resultSection = document.getElementById("quiz-results");
const resultBody = document.querySelector("#result-table tbody");
const scoreDisplay = document.getElementById("score-display");
const finalMessage = document.getElementById("final-message");
const music = document.getElementById("dramatic-music");

function loadAdvancedQuestion() {

    if(qIndex >= advancedQuiz.length){
        showAdvancedResults();
        return;
    }

    const q = advancedQuiz[qIndex];

    quizContainer.innerHTML = `
        <h3>${q.question}</h3>
        ${q.comment ? `<p>${q.comment}</p>` : ""}
        <div class="option-cards">
            ${q.options.map(opt => `
                <div class="option-card" onclick="selectAdvanced('${opt}')">
                    <img src="images/${opt}.jpg">
                    <p>${opt}</p>
                </div>
            `).join("")}
        </div>
    `;
}

function selectAdvanced(choice){
    answers.push(choice);
    if(choice === advancedQuiz[qIndex].guess){
        matchScore++;
    }
    qIndex++;
    loadAdvancedQuestion();
}

function showAdvancedResults(){

    quizContainer.innerHTML = "";
    resultSection.classList.remove("hidden");

    advancedQuiz.forEach((q,i)=>{
        const match = answers[i] === q.guess ? "✔" : "✘";
        resultBody.innerHTML += `
            <tr>
                <td>${q.question}</td>
                <td>${answers[i]}</td>
                <td>${q.guess}</td>
                <td>${match}</td>
            </tr>
        `;
    });

    scoreDisplay.innerHTML = `Connection Score: ${matchScore} / ${advancedQuiz.length}`;

    music.volume = 0.6;
    music.play();

    if(matchScore >= 7){
        finalMessage.innerHTML =
        "<br> we getting fucked tonight ...";
    } else {
        finalMessage.innerHTML =
        "Maybe I missed a few <br><br> But I will spend forever learning you. Because you are my favorite story.";
    }

    setTimeout(()=> finalMessage.classList.add("show"), 800);
}

loadAdvancedQuestion();


// --- Recommendations ---
const recommendBtn = document.getElementById('recommendBtn');
const recommendResult = document.getElementById('recommendResult');

const recommendations = ["Eternal Sunshine of the Spotless Mind","the queens gambit","malena","The Notebook","dr house","La La Land","hannibal"];

recommendBtn.addEventListener('click', ()=>{
    const random = recommendations[Math.floor(Math.random()*recommendations.length)];
    recommendResult.textContent = `I think you'll love watching: ${random} 💖`;
});

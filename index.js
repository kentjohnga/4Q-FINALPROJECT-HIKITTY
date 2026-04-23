var people = ["TEACHER", "DOCTOR", "ENGINEER", "ARTIST", "SCIENTIST", "ACTOR"];
var objects = ["LAPTOP", "UMBRELLA", "CELLPHONE", "BACKPACK", "PIANO", "TELEVISION"];
var animals = ["SIBERIANCAT", "BULLDOG", "KANGAROO", "DOLPHIN", "BUTTERFLY", "SEAURCHIN"];
var places = ["PUBLICSCHOOL", "KCCGRANDMALL", "BORACAYBEACH", "GRANDLIBRARY", "FINEDININGRESTAURANT", "OCEANPARK"];
var events = ["BIRTHDAYPARTY", "WEDDINGANNIVERSARY", "CHRISTMASCELEBRATION", "GRADUATIONCEREMONY", "FAMILYREUNION", "FESTIVAL"];

var words = [];
var displayArray = [];
var lives = 5;

var startTime;
var countdown;
var points = 0;
var timePoints;
var livesPoints;
var timeLimit = 120;
var timeLeft = timeLimit;

function updateHangmanImage() {
    var image = document.getElementById("hangmanImage");
    image.src = "images/hangman" + lives + ".png";
}

function checkLetter(letter, buttonId) {
    document.getElementById(buttonId).disabled = true;

    if (secretWord.includes(letter)) {
        for (var i = 0; i < secretWord.length; i++) {
            if (secretWord[i] === letter) {
                displayArray[i] = letter;
            }
        }
    } else {
        lives = lives - 1;
        document.getElementById("lives").innerText = lives;
        updateHangmanImage();
    }

    updateDisplay();
    checkWinOrLoss();
}

function pressA() { checkLetter("A", "btnA"); }
function pressB() { checkLetter("B", "btnB"); }
function pressC() { checkLetter("C", "btnC"); }
function pressD() { checkLetter("D", "btnD"); }
function pressE() { checkLetter("E", "btnE"); }
function pressF() { checkLetter("F", "btnF"); }
function pressG() { checkLetter("G", "btnG"); }
function pressH() { checkLetter("H", "btnH"); }
function pressI() { checkLetter("I", "btnI"); }
function pressJ() { checkLetter("J", "btnJ"); }
function pressK() { checkLetter("K", "btnK"); }
function pressL() { checkLetter("L", "btnL"); }
function pressM() { checkLetter("M", "btnM"); }
function pressN() { checkLetter("N", "btnN"); }
function pressO() { checkLetter("O", "btnO"); }
function pressP() { checkLetter("P", "btnP"); }
function pressQ() { checkLetter("Q", "btnQ"); }
function pressR() { checkLetter("R", "btnR"); }
function pressS() { checkLetter("S", "btnS"); }
function pressT() { checkLetter("T", "btnT"); }
function pressU() { checkLetter("U", "btnU"); }
function pressV() { checkLetter("V", "btnV"); }
function pressW() { checkLetter("W", "btnW"); }
function pressX() { checkLetter("X", "btnX"); }
function pressY() { checkLetter("Y", "btnY"); }
function pressZ() { checkLetter("Z", "btnZ"); }

function resetGame() {
    var selectedCategory = localStorage.getItem("category");

    if (selectedCategory === "people") {
        words = people;
    } 

    else if (selectedCategory === "objects") {
        words = objects;
    } 
    
    else if (selectedCategory === "animals") {
        words = animals;
    } 
    
    else if (selectedCategory === "places") {
        words = places;
    } 
    
    else if (selectedCategory === "events") {
        words = events;
    }

    var index = Math.trunc(Math.random() * words.length);
    secretWord = words[index];

    
    startTime = Date.now();
    timeLeft = timeLimit;
    lives = 5;
    document.getElementById("lives").innerText = lives;
    document.getElementById("message").innerText = "";
    document.getElementById("timeLeft").innerText = timeLeft;
    clearInterval(countdown);
    countdown = setInterval(updateTimer, 1000);
    updateHangmanImage();

    displayArray = [];
    var i = 0;
    while (i < secretWord.length) {
        displayArray[i] = "_";
        i++;
    }

    updateDisplay();
    var buttons = document.querySelectorAll(".keyboard button");
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].disabled = false;
    }
}

function updateTimer(){
    timeLeft--;
    document.getElementById("timeLeft").innerText = timeLeft;
    if(timeLeft<=0){
        clearInterval(countdown);
        document.getElementById("message").innerText = "GAME OVER! Word was: " + secretWord;
    }
}

function updateDisplay() {
    var text = " ";
    for (var i = 0; i < displayArray.length; i++) {
        text += displayArray[i] + " ";
    }
    document.getElementById("wordDisplay").innerText = text;
}

function checkWinOrLoss() {
    if (!displayArray.includes("_")) {
        var endTime=Date.now()
        var timeTaken=(endTime - startTime)/1000;
        livesPoints= lives*10;
        document.getElementById("message").innerText = "YOU WIN!";
        disableAll();
        if(timeTaken<=20){
            timePoints = 50;
        } 
        else if(timeTaken>20 && timeTaken<=120){
            timePoints = Math.round(((50-(timeTaken-20)*0.5)*10)/10);
        }
        points = livesPoints+timePoints;
        clearInterval(countdown);
        saveScore();
        disableAll();
    } 
    else if (lives <= 0) {
        document.getElementById("message").innerText = "GAME OVER! Word was: " + secretWord;
        saveScore();
        disableAll();
        points=0;
    }
}

function saveScore(){
    var username = localStorage.getItem("username");
    if(username){

        var leaderboard = localStorage.getItem("leaderboard");

        if (leaderboard) {
            leaderboard = JSON.parse(leaderboard);
        } else {
            leaderboard = [];
        }

        leaderboard.push({username: username, points: points});

        leaderboard.sort(function(player1, player2) {
            return player2.points - player1.points;
        });

        localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
    }
}

function disableAll() {
    var container = document.getElementById("keyboard");
    var buttons = document.querySelectorAll(".keyboard button");
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].disabled = true;
    }
}

resetGame();
let twentySecondsBtnEl = document.getElementById("twentySecondsBtn");
let thirtySecondsBtnEl = document.getElementById("thirtySecondsBtn");
let fortySecondsBtnEl = document.getElementById("fortySecondsBtn");
let oneMinuteBtnEl = document.getElementById("oneMinuteBtn");

let timerText = document.getElementById("timerText");

function displayTime(counter) {


}

twentySecondsBtnEl.onclick = function() {
    let counter = 20;
    //timerText.textContent = counter + " seconds left";
    let counterId = setInterval(function() {
        timerText.textContent = counter + " seconds left";
        counter = counter - 1;
        if (counter === 0) {
            clearTimeout(counterId);
            timerText.textContent = "your waiting time is complete";
        }

    }, 1000);
};


thirtySecondsBtnEl.onclick = function() {
    let counter = 30;
    timerText.textContent = counter + " seconds left";
    let counterId = setInterval(function() {
        timerText.textContent = counter + " seconds left";
        counter = counter - 1;
        if (counter === 0) {
            clearTimeout(counterId);
            timerText.textContent = "your waiting time is complete";
        }

    }, 500);
};

fortySecondsBtnEl.onclick = function() {
    let counter = 40;
    timerText.textContent = counter + " seconds left";
    let counterId = setInterval(function() {
        timerText.textContent = counter + " seconds left";
        counter = counter - 1;
        if (counter === 0) {
            clearTimeout(counterId);
            timerText.textContent = "your waiting time is complete";
        }

    }, 1000);
};


oneMinuteBtnEl.onclick = function() {
    let counter = 60;
    timerText.textContent = counter + " seconds left";
    let counterId = setInterval(function() {
        timerText.textContent = counter + " seconds left";
        counter = counter - 1;
        if (counter === 0) {
            clearTimeout(counterId);
            timerText.textContent = "your waiting time is complete";
        }

    }, 1000);
};
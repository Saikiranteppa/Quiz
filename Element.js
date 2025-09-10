const quations = [
    {
        quation:"Which is the largest animal in the world",
        answers : [
            { text:"Shark", correct: false },
            { text:"Blue Whale", correct: true },
            { text:"Elephant", correct: false },
            { text:"Giraffe", correct: false }
        ]
    },

    {
        quation:"Which is the smallest country in the world",
        answers : [
            { text:"Vatican City", correct: true },
            { text:"Bhutan", correct: false },
            { text:"Nepal", correct: false },
            { text:"Srilanka", correct: false }
        ]
    },

    {
        quation:"Which is the largest desert in the world",
        answers : [
            { text:"Kolahari", correct: false },
            { text:"Gobi", correct: false },
            { text:"Sahara", correct: false },
            { text:"Antarctica", correct: true }
        ]
    },

    {
        quation:"Which is the smallest containent in the world",
        answers : [
            { text:"Asia", correct: false },
            { text:"Australia", correct: true },
            { text:"Arctica", correct: false },
            { text:"Africa", correct: false }
        ]
    }

];

const quationElement = document.getElementById("quation");
const answerButtonsElement = document.getElementById("answer-buttons");
const nextBtnElement = document.getElementById("next-btn");

let currentuationIndex = 0;
let score = 0;

function startQuize(){
    currentuationIndex = 0;
    score = 0;
    nextBtnElement.innerHTML = "NEXT";
    showQuize();
}

function showQuize(){
    resetState()
    let currentQuation = quations[currentuationIndex];
    let quationNo = currentuationIndex + 1;
    quationElement.innerHTML = quationNo + ". " + currentQuation.quation

    currentQuation.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtonsElement.appendChild(button);

        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click",selectAnswer)
    })
}

function resetState(){
    nextBtnElement.style.display = 'none';
    while(answerButtonsElement.firstChild){
        answerButtonsElement.removeChild(answerButtonsElement.firstChild)
    }
}

function selectAnswer(event){
    const selectedBtn = event.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct")
        score++
    }
    else{
        selectedBtn.classList.add("incorrect")
    }

    Array.from(answerButtonsElement.children).forEach(button =>{
        if(button.dataset.correct === "true"){
            button.classList.add("correct")
        }
        button.disabled = "true"
    })
    nextBtnElement.style.display = "block"
}

function showScore(){
    resetState();
    quationElement.innerHTML = `You scored ${score} out of ${quations.length}!`
    nextBtnElement.innerHTML = "Play Again!!";
    nextBtnElement.style.display = "block"
}

function handleNxtButton(){
    currentuationIndex++;
    if(currentuationIndex < quations.length){
        showQuize();
    }
    else{
        showScore();
    }
}


nextBtnElement.addEventListener("click", ()=>{
    if(currentuationIndex < quations.length){
        handleNxtButton();
    }
    else{
        startQuize();
    }
})

startQuize();
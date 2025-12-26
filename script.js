let numberToGuess = Math.round(Math.random() * 100);
let tryNumber = 0;

function guessTheNumber() {

    tryNumber = tryNumber + 1;
    displaytries.innerHTML = "Versuche: " + tryNumber;
    alert(numberToGuess)

    if(numberToGuess == myNumber.value) {
    headline.innerHTML = "Du hast gewonnen " ;
    let jsConfetti = new JSConfetti();
    jsConfetti.addConfetti();
    }
 
    if(numberToGuess > myNumber.value) {
    headline.innerHTML = "Die Zahl ist größer !";
    }

    if(numberToGuess < myNumber.value) {
    headline.innerHTML = "Die Zahl ist kleiner !";
    }

    myNumber.value = ""; 
}
// ----------(( PART )) = 1

// Letters
const letters = "abcdefghijklmnopqrstuvwxyz";

// Get Arrey From Letters
let lettersArray = Array.from(letters);

// Select Letters Container
let lettersContainer = document.querySelector(".letters");


// ----------(( PART )) = 2

// Generate Letters
lettersArray.forEach(letter => {

    // Create Span
    let span = document.createElement("span");

    // Create Letter Text Node
    let theLetter = document.createTextNode(letter);

    // Append The Letter To Span
    span.append(theLetter);

    span.className = "letters-box";

    // Append Span To The Letters Container
    lettersContainer.append(span);

});


// ----------(( PART )) = 3

// Object Of Words + Categories
const words = {
    programming: ["php", "javascript", "go", "scala", "fortran", "r", "mysql", "python"],
    movies: ["prestige", "inspection", "parasite", "interstellar", "whiplash", "memento", "coco", "up"],
    people: ["albert einstein", "hitchcock", "alexander", "cleopatra", "mahatma gandhi"],
    countries: ["syria", "turkey", "cyprus", "iran", "lebanon"],
};

// Get Random Proprety
let allKeys = Object.keys(words);

let randomPropNum = Math.floor(Math.random() * allKeys.length); // Random Key Index
let randomPropName = allKeys[randomPropNum]; // Random Key
let randomPropValue = words[randomPropName]; // Random key Value

let randomValueNum = Math.floor(Math.random() * randomPropValue.length); // Random Word Index
let randomValueWord = randomPropValue[randomValueNum]; // Random Word

// Set Category In Info
document.querySelector(".game-info .category span").textContent = randomPropName;


// ----------(( PART )) = 4

// Select Letters Guess Element
let lettersGuessContainer = document.querySelector(".letters-guess");

// Convert Chosen Word To Array
let lettersAndSpace = Array.from(randomValueWord);

// Create Spans Depened On Word
lettersAndSpace.forEach(letter => {
    
    // Create Empty Span
    let emptySpan = document.createElement("span");

    // If The Word Contains a Space
    if (letter === " ") {
        
        // Add Class To Span
        emptySpan.className = "has-space";

    }

    // Append Span To The Guess Container
    lettersGuessContainer.append(emptySpan);

});

// Select Guess Spans
let guessSpans = document.querySelectorAll(".letters-guess span");

// Set Wrong Attempts
let wrongAttempts = 0;

// Select The Draw Element
let theDraw = document.querySelector(".hangman-draw");


// ----------(( PART )) = 5

// Handle Clicking On Letters
window.document.addEventListener("click", (e) => {

    // Set The Choose Status
    let theStatus = false;

    if (e.target.classList.contains("letters-box")) {

        // Add Class To Clicked Letter
        e.target.classList.add("clicked");

        // Get Clicked letter
        let theClickedLetter = e.target.textContent.toLowerCase();

        // The Chosen Word
        let theChosenWord = Array.from(randomValueWord.toLowerCase());

        theChosenWord.forEach((wLetter, wIndex) => {

            // If The Clicked Letter Equal To One Of The Chosen Word Letter
            if (theClickedLetter === wLetter) {

                // Set Status To Correct
                theStatus = true;

                // Loop On All Guess Spans
                guessSpans.forEach((span, sIndex) => {

                    if (wIndex === sIndex) {

                        span.innerHTML = theClickedLetter;

                    }

                });

            }

        });

        // Outside Loop

        // If Letter Is Wrong
        if (theStatus !== true) {

            // Increase The Wrong Attempts
            wrongAttempts++;

            // Add Class Wrong On The Draw Element
            theDraw.classList.add(`wrong-${wrongAttempts}`);

            // Play Fail Sound
            document.getElementById("fail-sound").currentTime = 0;
            document.getElementById("fail-sound").play();

            // Add Class To Remove Standing Man
            document.querySelector(".standing-man").classList.add("hidden");

            if (wrongAttempts === 8) {

                setTimeout(() => {

                    endGame();

                    // Play Loss Sound
                    document.getElementById("lose-sound").currentTime = 0;
                    document.getElementById("lose-sound").play();

                }, 1500);

                lettersContainer.classList.add("finished");

            }

        } else {

            // Play Success Sound
            document.getElementById("success-sound").currentTime = 0;
            document.getElementById("success-sound").play();

            winGame("Congratulations! You Won!");

        }

    }

});

// ----------(( PART )) = 6

// Create Popup Function
function createPopup(value) {

    // Create Popup Div
    let div = document.createElement("div");

    // Create Popup Span
    let span = document.createElement("span");

    // Append Text To Span
    span.textContent = `'${randomValueWord}'`;

    // Create Text 
    let divtext = value === "Game Over" ? 
        document.createTextNode(`${value}, The Word Is `) 
        : 
        document.createTextNode(`${value}`)
    ;

    // Append Text To Div
    div.append(divtext);

    // Append Span To Div
    value === "Game Over" ? div.append(span) : "";

    // Add Class On Div
    div.classList.add("popup");

    // Add Reload Button
    let btn = document.createElement("button");

    // Add Class To Button
    btn.className = "reload-btn";

    // Button Inner Text
    btn.textContent = "Reload";

    div.append(btn);

    // Append Popup To Body 
    document.querySelector(".container").append(div);


    btn.addEventListener("click", () => {

        window.location.reload();

    });

};

// End Game Function
function endGame(textValue = "Game Over") {

    createPopup(textValue);

};


// ----------(( PART )) = 7

// Won Game Function
function winGame(textValue) {

    let guessSpansArray = Array.from(guessSpans);

    let allLetterGuessed = guessSpansArray.every(

        span => span.textContent !== "" 
        
        || 
        
        span.classList.contains("has-space"))

    ;

    if (allLetterGuessed) {

        createPopup(textValue);

        lettersContainer.classList.add("finished");

        // Play Won Sound
        document.getElementById("win-sound").currentTime = 0;
        document.getElementById("win-sound").play();

    } 

};


// ----------(( PART )) = 8

document.addEventListener("keydown", (e) => {

    if (lettersContainer.classList.contains("finished")) return;

    let clickedLitter = Array.from(document.querySelectorAll(".letters-box"))

        .find(

            span => span.textContent === e.key.toLowerCase()

            &&

            !span.classList.contains("clicked")
        )

    ;

    if (clickedLitter) clickedLitter.click();

});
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

    if (e.target.className === "letters-box") {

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

        }

    }

});


// Letters
const letters = "abcdefghijklmnopqrstuvwxyz";

// Get Arrey From Letters
let lettersArray = Array.from(letters);

// Select Letters Container
let lettersContainer = document.querySelector(".letters");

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

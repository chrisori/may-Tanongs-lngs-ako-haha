// script.js

// Function to handle button click events
function selectOption(option) {
    // Check which option was clicked
    if (option === 'yes') {
        // Flash rainbow colors
        flashRainbowColors(function() {
            document.getElementById('question').style.display = 'none'; // Hide the question
            displaymemes(); // Display the memes.gif
        });
    } else if (option === 'no') {
        // Change text on the "No" button to "You sure?"
        document.getElementById('no-button').innerText = 'You sure?'; 
        // Increase font size of "Yes" button
        var yesButton = document.getElementById('yes-button');
        var currentFontSize = window.getComputedStyle(yesButton).getPropertyValue('font-size');
        var newSize = parseFloat(currentFontSize) * 2; // Increase font size by  * 2px
        yesButton.style.fontSize = newSize + 'px';
    } else {
        // If neither "Yes" nor "No" was clicked, show an alert message
        alert('Invalid option!');
    }
}

// Function to flash rainbow colors and then execute a callback function
function flashRainbowColors(callback) {
    var colors = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#9400d3'];
    var i = 0;
    var interval = setInterval(function() {
        document.body.style.backgroundColor = colors[i];
        i = (i + 1) % colors.length;
    }, 200); // Change color every 200 milliseconds
    setTimeout(function() {
        clearInterval(interval);
        document.body.style.backgroundColor = ''; // Reset background color
        if (callback) {
            callback();
        }
    }, 2000); // Flash colors for 2 seconds
}

// Function to display the play.gif initially
function displayplay() {
    // Get the container where the image will be displayed
    var imageContainer = document.getElementById('image-container');
    // Create a new Image element for the play
    var playImage = new Image();
    // Set the source (file path) for the play image
    playImage.src = 'play.gif'; // Assuming the play image is named "play.gif"
    // Set alternative text for the image (for accessibility)
    playImage.alt = 'Play';
    // When the play image is fully loaded, add it to the image container
    playImage.onload = function() {
        imageContainer.appendChild(playImage);
    };
}

// Function to display the memes.gif
function displaymemes() {
    // Clear existing content in the image container
    document.getElementById('image-container').innerHTML = '';
    // Get the container where the image will be displayed
    var imageContainer = document.getElementById('image-container');
    // Create a new Image element for the memes
    var memesImage = new Image();
    // Set the source (file path) for the memes image
    memesImage.src = 'memes.gif'; // Assuming the memes image is named "memes.gif"
    // Set alternative text for the image (for accessibility)
    memesImage.alt = 'memes';
    // When the memes image is fully loaded, add it to the image container
    memesImage.onload = function() {
        imageContainer.appendChild(memesImage);
        // Hide the options container
        document.getElementById('options').style.display = 'none';
    };
}

// Display the memes.gif initially
displayplay();
// Get all elements by ID
let targetInput = document.getElementById("targetDate");
let startBtn = document.getElementById("startBtn");

let daysEl = document.getElementById("days");
let hoursEl = document.getElementById("hours");
let minutesEl = document.getElementById("minutes");
let secondsEl = document.getElementById("seconds");

let message = document.getElementById("message");

let countdownInterval; // To store setInterval reference

// Function to start countdown
startBtn.addEventListener("click", function() {
    // Clear any previous countdown
    clearInterval(countdownInterval);

    // Get user input date and time
    let targetDate = new Date(targetInput.value);

    if (isNaN(targetDate)) {
        message.innerText = "Please select a valid date and time!";
        return;
    }

    // Function that updates the timer every second
    countdownInterval = setInterval(function() {
        let now = new Date();
        let difference = targetDate - now; // in milliseconds

        // If the date has passed
        if (difference <= 0) {
            clearInterval(countdownInterval);
            message.innerText = "🎉 The event time has arrived!";
            daysEl.innerText = hoursEl.innerText = minutesEl.innerText = secondsEl.innerText = "00";
            return;
        }

        // Time calculations
        let days = Math.floor(difference / (1000 * 60 * 60 * 24));
        let hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        let minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        let seconds = Math.floor((difference % (1000 * 60)) / 1000);

        // Update the UI
        daysEl.innerText = days < 10 ? "0" + days : days;
        hoursEl.innerText = hours < 10 ? "0" + hours : hours;
        minutesEl.innerText = minutes < 10 ? "0" + minutes : minutes;
        secondsEl.innerText = seconds < 10 ? "0" + seconds : seconds;

        // Optional message
        message.innerText = "Counting down...";
    }, 1000);
});


// Game variables
let gameStarted = false;
let wins = 0;
let losses = 0;
let draws = 0;
let results = [];

// Start Game Function
function startGame() {
    let name = document.getElementById("playerName").value.trim();

    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    gameStarted = true;

    document.getElementById("welcomeMsg").innerHTML =
        "Welcome, " + name + "!";

    document.getElementById("startTime").innerHTML =
        "Game started on: " + new Date();
}

// Generate Computer Choice
function getComputerChoice() {
    let choices = ["rock", "paper", "scissors"];

    let randomIndex = Math.floor(Math.random() * 3);

    return choices[randomIndex];
}

// Play Round Function
function playRound(playerChoice) {

    if (!gameStarted) {
        alert("Click Start Game first.");
        return;
    }

    let computerChoice = getComputerChoice();

    // Change player and computer images
    document.getElementById("playerImg").src =
        playerChoice + ".png";

    document.getElementById("computerImg").src =
        computerChoice + ".png";

    let roundResult = "";

    let resultElement = document.getElementById("result");

    // Determine the winner
    if (playerChoice === computerChoice) {

        roundResult = "Draw";
        draws++;

        resultElement.innerHTML = "It's a draw!";
        resultElement.style.color = "grey";

    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "scissors" && computerChoice === "paper") ||
        (playerChoice === "paper" && computerChoice === "rock")
    ) {

        roundResult = "Win";
        wins++;

        resultElement.innerHTML =
            "You Win! " + playerChoice + " beats " + computerChoice + "!";

        resultElement.style.color = "green";

    } else {

        roundResult = "Lose";
        losses++;

        resultElement.innerHTML =
            "You Lose! " + computerChoice + " beats " + playerChoice + "...";

        resultElement.style.color = "red";
    }

    // Update scoreboard
    document.getElementById("wins").innerHTML = wins;
    document.getElementById("losses").innerHTML = losses;
    document.getElementById("draws").innerHTML = draws;

    // Store round result in array
    results.push(roundResult);

    let roundNumber = results.length;

    // Add round to history table
    let historyBody = document.getElementById("historyBody");

    historyBody.innerHTML +=
        "<tr>" +
            "<td>" + roundNumber + "</td>" +
            "<td>" + playerChoice + "</td>" +
            "<td>" + computerChoice + "</td>" +
            "<td>" + roundResult + "</td>" +
        "</tr>";
}

// Show Summary Function
function showSummary() {

    let totalRounds = results.length;

    if (totalRounds === 0) {
        document.getElementById("summary").innerHTML =
            "No rounds played yet.";
        return;
    }

    let winCount = 0;

    // Count the number of wins using a for loop
    for (let i = 0; i < results.length; i++) {

        if (results[i] === "Win") {
            winCount++;
        }
    }

    // Calculate win percentage
    let winPercentage = Math.round(
        (winCount / totalRounds) * 100
    );

    // Display summary
    document.getElementById("summary").innerHTML =
        "You played " + totalRounds +
        " rounds and won " + winPercentage + "%";
}

// Reset Game Function
function resetGame() {

    gameStarted = false;

    wins = 0;
    losses = 0;
    draws = 0;

    results = [];

    // Reset scoreboard
    document.getElementById("wins").innerHTML = "0";
    document.getElementById("losses").innerHTML = "0";
    document.getElementById("draws").innerHTML = "0";

    // Clear history
    document.getElementById("historyBody").innerHTML = "";

    // Clear result and summary
    document.getElementById("result").innerHTML = "Make your move!";
    document.getElementById("summary").innerHTML = "";

    // Reset images
    document.getElementById("playerImg").src = "rock.png";
    document.getElementById("computerImg").src = "rock.png";

    // Clear welcome message and start time
    document.getElementById("welcomeMsg").innerHTML = "";
    document.getElementById("startTime").innerHTML = "";
}

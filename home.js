function validateName() {
    var username = document.getElementById("username").value;

    if (!/^[A-Za-z0-9_]+$/.test(username)) {
        alert("Use only letters, numbers, and underscores for username.");
        return false;
    }


    localStorage.setItem("username", username);
}

function displayGreetings() {
    var storedUsername = localStorage.getItem("username");

    if (storedUsername) {
        document.getElementById("greetings").innerText = "Welcome back, " + storedUsername + "!";
    }
}

displayGreetings();
displayLeaderboard();

function resetUsername() {
    localStorage.removeItem("username");
    alert("Username has been reset. Please refresh the page and enter a new username.");
}

function displayLeaderboard() {
    var leaderboard = localStorage.getItem("leaderboard");
    if (leaderboard) {
        leaderboard = JSON.parse(leaderboard);
    } else {
        leaderboard = [];
    }
    var list = document.getElementById("leaderboardList");

    list.innerHTML = "";

    leaderboard.sort(function(player1, player2) {
        return player2.points - player1.points;
    });

    var html = "";
    for (var i = 0; i < leaderboard.length && i < 5; i++) {
        html += leaderboard[i].username + " " + leaderboard[i].points + "<br>";
    }

    list.innerHTML = html;
}
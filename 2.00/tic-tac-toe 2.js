
let btn = document.getElementsByClassName("btn")

let winCond = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]

let prev = "0"
let gameOver = false

// Start with O
document.getElementById("startO").addEventListener("mousemove", function() {
    
    // resetGame()
    
    
    prev = "X"
})

// Start with X
document.getElementById("startX").addEventListener("mousemove", function() {
    // resetGame()
    prev = "O"
})

// Game logic
for (let i = 0; i < btn.length; i++) {

    btn[i].addEventListener("click", function() {

        if (btn[i].innerHTML != "" || gameOver) {
            return
        }

        if (prev == "O") {
            btn[i].innerHTML = "X"
            prev = "X"
        }
        else {
            btn[i].innerHTML = "O"
            prev = "O"
        }

        win()
    })
}

// Winning condition
function win() {

    for (let i = 0; i < winCond.length; i++) {

        let a = winCond[i][0]
        let b = winCond[i][1]
        let c = winCond[i][2]

        if (
            btn[a].innerHTML != "" &&
            btn[a].innerHTML == btn[b].innerHTML &&
            btn[b].innerHTML == btn[c].innerHTML
        ) {

            document.getElementById("message").innerHTML =
                btn[a].innerHTML + " Wins!"

            gameOver = true
            return
        }
    }

    // Draw condition
    let draw = true

    for (let i = 0; i < btn.length; i++) {

        if (btn[i].innerHTML == "") {
            draw = false
        }
    }

    if (draw) {
        document.getElementById("message").innerHTML = "Draw!"
        gameOver = true
    }
}

// Reset function
function resetGame() {

    for (let i = 0; i < btn.length; i++) {
        btn[i].innerHTML = ""
    }

    prev = "0"
    gameOver = false

    document.getElementById("message").innerHTML = ""
}

// Reset button
document.getElementById("reset").addEventListener("click", resetGame)

let ws
let gameNumber
let iPlayer
let otherPlayer
let activeGame
let gameState

function start() {
    checkToken()
    let token = sessionStorage.getItem('token')
    let username = sessionStorage.getItem('username')

    gameNumber = 0
    iPlayer = {}
    otherPlayer = {}
    activeGame = false
    gameState = ["", "", "", "", "", "", "", "", ""]

    if (token && username) {
        showLogout()
        showBtnMyStat()
        hideLoginSignup()
        showUsername(username)

        ws = new WebSocket(`ws://${location.host}/ws?token=${token}`)
        wsFunctions()
        return
    }
    ws = new WebSocket(`ws://${location.host}/ws`)
    wsFunctions()
}

function wsFunctions() {
    ws.onopen = function (event) {
        newUser()
    }

    ws.onmessage = function (event) {
        let data = JSON.parse(event.data)
        switch (data.action) {
            case 'new':
                gameList(data.games)
                break
            case 'create':
                createdGame(data.number, data.player)
                break
            case 'join':
                startGame(data.number, data.player, data.other_player, data.move)
                break
            case 'move':
                moveGame(data.is_active, data.cell, data.move, data.state, data.message)
                break
            case 'close':
                actionCloseGame(data.games)
                break
            case 'error':
                errorGame(data.message)
                break
            case 'online':
                onlineUsers(data.count)
                break
            case 'top':
                topUsers(data.top)
                break
            case 'stat':
                myStat(data.stat)
                break
            default:
                break
        }
    }
}


function send(data) {
    ws.send(JSON.stringify(data))
}


function newUser() {
    send({ action: 'new' })
}


function createGame() {
    send({ action: 'create' })
}


function createdGame(number, player) {
    iPlayer = player
    gameNumber = number
    changeGameStatusMessage('Waiting for another player...')
    newGame()
}


function joinGame(event) {
    let btn = event.target
    send({ action: 'join', game: parseInt(btn.id) })
}


function startGame(number, player, other_player, move) {
    iPlayer = player
    otherPlayer = other_player
    activeGame = move
    gameNumber = number
    if (move) {
        changeGameStatusMessage(`Your turn. To you join the player ${otherPlayer.username} - ${otherPlayer.state}`)
    } else {
        changeGameStatusMessage(
            `Player turn ${otherPlayer.state}. 
            To you join the player ${otherPlayer.username} - ${otherPlayer.state}`
        )
    }
    newGame(move)
}


function moveGame(is_active, cellIndex, move, state, message) {
    let cellClicked = document.querySelector(`[data-cell-index="${cellIndex}"]`)
    changeGameStatusMessage(message)
    activeGame = move

    if (!activeGame || gameState[cellIndex] !== "") {
        return
    }

    cellClicked.innerHTML = state
    gameState[cellIndex] = state

    if (!is_active) {
        activeGame = is_active
    }
}


function gameList(games) {
    let gameList = document.getElementById('gameList')
    let ch = gameList.lastElementChild
    if (ch) {
        gameList.removeChild(ch)
    }
    let j = 0
    for (let i in games) {
        let gameList = document.getElementById('gameList')
        let li = document.createElement('li')
        let text = document.createTextNode(`${j + 1} `)
        let span = document.createElement('span')
        span.innerHTML = games[i].creator
        let btn = document.createElement('button')
        btn.id = `${i}`
        btn.className = 'btn-join'

        if (!games[i].isActive) {
            btn.addEventListener('click', joinGame)
            btn.innerHTML = 'Join'
        } else {
            btn.disabled = true
            btn.innerHTML = 'Close'
        }

        li.appendChild(text)
        li.appendChild(span)
        li.appendChild(btn)
        gameList.appendChild(li)
        j++
    }
}

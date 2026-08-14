const cells = document.querySelectorAll('.cell')
const btn = document.querySelector('button')

const c1 = document.getElementById('1')
const c2 = document.getElementById('2')
const c3 = document.getElementById('3')
const c4 = document.getElementById('4')
const c5 = document.getElementById('5')
const c6 = document.getElementById('6')
const c7 = document.getElementById('7')
const c8 = document.getElementById('8')
const c9 = document.getElementById('9')

let board = ["", "", "", "", "", "", "", "", ""]
const wins = [[0,1,2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6]]

const h1 = document.querySelector('h1')

let turn = "p1"
let turnCount = 0

btn.addEventListener('click', extractBtn)

function extractBtn (e){
    e.preventDefault()
    location.reload()
}

cells.forEach(cell =>{
    cell.addEventListener('click', extractCell)
    function extractCell(e){
        e.preventDefault();
        noughtsOrCross(cell);
    }
})

function checkWin(){
    if((c1.textContent === "X" && c2.textContent === "X" && c3.textContent === "X") || (c4.textContent === "X" && c5.textContent === "X" && c6.textContent === "X") || 
        (c7.textContent === "X" && c8.textContent === "X" && c9.textContent === "X") || (c1.textContent === "X" && c4.textContent === "X" && c7.textContent === "X") || 
        (c2.textContent === "X" && c5.textContent === "X" && c8.textContent === "X") || (c3.textContent === "X" && c6.textContent === "X" && c9.textContent === "X") ||
        (c1.textContent === "X" && c5.textContent === "X" && c9.textContent === "X") || (c3.textContent === "X" && c5.textContent === "X" && c7.textContent === "X"))
        {
        h1.textContent = "p1 wins";
        btn.classList.remove('hidden')
        btn.disabled = false
        
        turn = ""
    } else if((c1.textContent === "O" && c2.textContent === "O" && c3.textContent === "O") || (c4.textContent === "O" && c5.textContent === "O" && c6.textContent === "O") || 
        (c7.textContent === "O" && c8.textContent === "O" && c9.textContent === "O") || (c1.textContent === "O" && c4.textContent === "O" && c7.textContent === "O") || 
        (c2.textContent === "O" && c5.textContent === "O" && c8.textContent === "O") || (c3.textContent === "O" && c6.textContent === "O" && c9.textContent === "O") ||
        (c1.textContent === "O" && c5.textContent === "O" && c9.textContent === "O") || (c3.textContent === "O" && c5.textContent === "O" && c7.textContent === "O"))
        {
        h1.textContent = "You Lose";
        btn.classList.remove('hidden')
        btn.disabled = false
        
        turn = ""
    } else if (turnCount === 9){
        turn = ''
        h1.textContent = "Draw";
        btn.classList.remove('hidden')
        btn.disabled = false
    }

}

function noughtsOrCross(cell){
    
    if( cell.textContent === ""){
        if (turn === 'p1'){
            cell.textContent = "X"
            board[cell.id -1] = "X" 
            turnCount++  
            checkWin()    
            turn = "p2"
            setTimeout(computerTurn, 1000)
            //cell.classList.add("X")
            
            
        }

    }
    
    function computerTurn(){
        turnCount++
        let move = robot()
        board[move] = "O"
        const compCell = document.getElementById(`${move + 1}`)
        compCell.textContent = "O"
        checkWin()
        turn = "p1"
    }

}

function robot(){
    for (let line of wins) {
        const [a,b,c] = line
        if (board[a] === "O" && board[b] === "O" && board[c] ===""){
            return c
        }
        if (board[b] === "O" && board[c] === "O" && board[a] ===""){
            return a
        }
        if (board[c] === "O" && board[a] === "O" && board[b] ===""){
            return b
        }
    }
    for (let line of wins) { 
        const [a,b,c] = line
        if (board[a] === "X" && board[b] === "X" && board[c] ===""){
            return c
        }
        if (board[b] === "X" && board[c] === "X" && board[a] ===""){
            return a
        }
        if (board[c] === "X" && board[a] === "X" && board[b] ===""){
            return b
        }
    }
    if (board[4] === ''){ return 4 }

    const corners = [0,2,6,8].filter(i => board[i] === "")
    if (corners.length > 0){return corners[0]}

    //filters out any filled squares
    const empty = board.map((v,i) => v === "" ? i:null).filter(v => v !== null)
    //randomly choses between options
    return empty[Math.floor(Math.random()*empty.length)]
}
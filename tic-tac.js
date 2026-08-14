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

function temp(){
    console.log("temp");
}
//add x and o to grid
function noughtsOrCross(cell){
    turnCount++
    if( cell.textContent === ""){
        if (turn === 'p1'){
            cell.textContent = "X"
            turn = "p2"
            cell.classList.add("X")           
        } else if (turn === 'p2'){
            cell.textContent = "O"
            turn = "p1"
            cell.classList.add("O")          
        }
    }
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
        h1.textContent = "p2 wins";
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


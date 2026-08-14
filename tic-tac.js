const cells = document.querySelectorAll('.cell')

cells.forEach(cell =>{
    cell.addEventListener('click', extractCell)
    function extractCell(e){
        e.preventDefault();
        console.log(cell);
    }
})

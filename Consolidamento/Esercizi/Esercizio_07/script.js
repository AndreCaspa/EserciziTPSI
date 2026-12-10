const canaleElem = document.getElementById("canale")
const volumeElem = document.getElementById("volume")

const minChannell = 1
const maxChannell = 99

let canaleCorrente = 1
let volumeAttuale = 10

//mappa dei tasti
const tvMap = {
    ArrowUp : () => canaleCorrente = limit(canaleCorrente + 1, minChannell, maxChannell), 
    ArrowDown : () => canaleCorrente = limit(canaleCorrente - 1, minChannell, maxChannell),
    m : () => volumeAttuale = 0,
    ArrowLeft : () => volumeAttuale = limit(volumeAttuale -1, 0, 20),
    ArrowRight : () => volumeAttuale = limit(volumeAttuale +1, 0, 20)

}

function limit(valore,min,max){
    if(valore<min) return min
    if(valore>max) return max
    return valore
}

// funzione gestore tasti
function gestoreTasti(map, dopo){
    return (e) => {
        if(map[e.key] !== undefined) {
            map[e.key]()
            dopo()
        }
    }
}


document.addEventListener("keydown", gestoreTasti(tvMap, () => {
    canaleElem.textContent = canaleCorrente
    volumeElem.textContent = volumeAttuale
}))

const canaleElem = document.getElementById("canale")
const volumeElem = document.getElementById("volume")
const errElem = document.getElementById("ultimoTasto")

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

for(let i=1; i<= 9; i++){
    tvMap[String(i)] = () => canaleCorrente = i
}

function limit(valore,min,max){
    if(valore<min) return min
    if(valore>max) return max
    return valore
}

// funzione gestore tasti
function gestoreTasti(map, dopo, seMancante){
    return (e) => {
        if(map[e.key] !== undefined) {
            map[e.key]()
            dopo()
        }else{
            seMancante(e)
        }
    }
}

function showResult(){
    canaleElem.textContent = canaleCorrente
    volumeElem.textContent = volumeAttuale
}

document.addEventListener("keydown", gestoreTasti(tvMap, showResult, (event) =>{
    errElem.textContent = "Tasto non assegnato: " + event.key
}))

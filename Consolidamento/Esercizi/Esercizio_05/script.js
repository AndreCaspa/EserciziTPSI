const titoloElem = document.getElementById("titolo")
const countTitoloElem = document.getElementById("contaTitolo")
const descrizioneElem = document.getElementById("descrizione")
const countDescElem = document.getElementById("contaDescrizione")

const maxTitoloLength = 30

function checkInput(){
       //let titoloVal = titoloElem.value //salviamo in una variabile la stringa nel box
    if(titoloElem.value.length > maxTitoloLength){
        titoloElem.value = titoloElem.value.slice(0, maxTitoloLength);
    } 
    countTitoloElem.textContent = titoloElem.value.length + "/ " + maxTitoloLength //la string è un vettore quindi possiamo usare length e ci da il numero
}

function limitatore(max, contaElem){
    return (e) => {
       const field =  e.target
       if(field.value.length > max){
            field.value = field.value.slice(0, max)
       }
       contaElem.textContent = field.value.length + "/ " + maxTitoloLength
    }   
}

titoloElem.addEventListener("input", limitatore(maxTitoloLength, countTitoloElem))
descrizioneElem.addEventListener("input", limitatore(100, countDescElem))

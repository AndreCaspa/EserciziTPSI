const titoloELem = document.getElementById("titolo")
const contaTitoloElem = document.getElementById("contaTitolo")
const descrizioneElem = document.getElementById("descrizione")
const contaDescrizioneElem = document.getElementById("contaDescrizione")

function counter(maxElem) {
    const testo = titoloELem.value //salvo su una variabile il testo 
    const caratteri = testo.length //conto i caratteri del testo

    if(caratteri < maxElem){
        contaTitoloElem.textContent = caratteri + "/" + maxElem
    }else{
        const testoNuovo = testo.slice(0, maxElem) //taglia i caratteri in più fino ad arrivare a maxElem
        titoloELem.value = testoNuovo //cambiamo il valore del testo 
    }
}

function limitatore(max, contaElem){
    return () => {
        
    }
}

titoloELem.addEventListener("input", () => counter(30))

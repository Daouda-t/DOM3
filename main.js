let remainingTime = document.querySelector('#remaining-time') // tempo rimanente (countdown che visualizzaremo)
let countdownInput = document.querySelector('#countdown-input')  // elemento che permette all'utente di inserire il secondi
let startButton = document.querySelector('#startBtn')  // button start
let stopBtn = document.querySelector('#stopBtn')  // button stop
let resetBtn = document.querySelector('#resetBtn')  // button reset


let interval;
let counter;
let remainingSeconds = 0


startButton.addEventListener('click',()=>{
    clearInterval(interval)
    counter = countdownInput.value  //secondi che inserira' l'utente



if (remainingSeconds !==0){
    counter = remainingSeconds;
}

    interval = setInterval(()=> {
        if (counter <= 0){
            clearInterval(interval)
            remainingTime.innerHTML = `Tempo scaduto!`
        } else {
            remainingTime.innerHTML = counter
            counter--
        }
    }, 1000)
})


stopBtn.addEventListener('click',()=>{
    clearInterval(interval)
    remainingSeconds = counter
})

resetBtn.addEventListener('click',()=>{
    clearInterval(interval)
    remainingTime.innerHTML = ``
    countdownInput.value = ``
})
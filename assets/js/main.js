let coinButton = document.getElementById("coinButton")
let coinDisplay = document.getElementById("coinDisplay")

let dollars = 0

function displayMoney(){
    coinDisplay.innerText = "You have "+dollars+" dollars."

}

coinButton.addEventListener('click',function(){
    dollars+=1
    displayMoney()
})
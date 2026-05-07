let coinButton = document.getElementById("coinButton")
let coinDisplay = document.getElementById("coinDisplay")
let timeDisplay = document.getElementById("timeDisplay")
let elonMoney = document.getElementById("elonMoney")
let baristaMoney = document.getElementById("baristaMoney")
let teacherMoney = document.getElementById("teacherMoney")
let dollars = 0
let totalSecsOpen = 0
let secsOpen = 0
let minsOpen = 0
let hoursOpen = 0

function displayMoney(){
    coinDisplay.innerText = "You have made "+dollars+" dollars."

}

function displayTime(){
    timeDisplay.innerText = "This site has been open for " + hoursOpen + " hours, " + minsOpen + " minutes, and " + secsOpen + " seconds."
}

function displayElon(){
    elonMoney.innerText = "Elon Musk has made "+ totalSecsOpen*874 +" dollars."

}

function displayBar(){
    baristaMoney.innerText = "A barista has made "+ Math.round((totalSecsOpen*0.0036)*100)/100  +" dollars."

}

function displayTeacher(){
    teacherMoney.innerText = "A teacher has made "+ Math.round((totalSecsOpen*0.007)*100)/100 +" dollars."

}

coinButton.addEventListener('click',function(){
    dollars+=1
    displayMoney()
})

setInterval(()=>{
    
    console.log( hoursOpen +' hours, ' + minsOpen +' minutes, ' + secsOpen +' seconds' + ' | total seconds open: ' + totalSecsOpen)
    
    secsOpen ++
    totalSecsOpen ++

    if (secsOpen > 59) {
        secsOpen = 0
        minsOpen ++
    }
    if (minsOpen > 59){
        minsOpen = 0
        hoursOpen ++
    }

    displayTime()
    displayElon()
    displayBar()
    displayTeacher()

}, 1000)


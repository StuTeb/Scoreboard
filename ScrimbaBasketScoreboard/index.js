let homescoreEl = document.getElementById("home-score")
let awayscoreEl = document.getElementById("away-score")
let homescore = 0
let awayscore = 0

/*let plusOneHome = document.getElementById("onehome")
let plusTwoHome = document.getElementById("twohome")
let plusThreeHome = document.getElementById("threehome")

let plusOneAway = document.getElementById("oneaway")
let plusTwoAway = document.getElementById("twoaway")
let plusThreeAway = document.getElementById("threeaway")*/



function addOneHome(){
    homescore+=1
    homescoreEl.innerText=homescore
}

function addTwoHome(){
    homescore+=2
    homescoreEl.innerText=homescore
}

function addThreeHome(){
    homescore+=3
    homescoreEl.innerText=homescore
}

function addOneAway(){
    awayscore+=1
    awayscoreEl.innerText=awayscore
}

function addTwoAway(){
    awayscore+=2
    awayscoreEl.innerText=awayscore
}

function addThreeAway(){
    awayscore+=3
    awayscoreEl.innerText=awayscore
}
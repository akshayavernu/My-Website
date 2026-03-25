const deBtn = document.getElementById("deBtn");
const reBtn = document.getElementById("reBtn");
const inBtn = document.getElementById("inBtn");

const digitCnt = document.getElementById("digitCnt");
let counter = 0;

deBtn.onclick = function(){
    counter--;
    digitCnt.textContent = counter;
}

inBtn.onclick = function(){
    counter++;
    digitCnt.textContent = counter;
}

reBtn.onclick = function(){
    counter = 0;
    digitCnt.textContent = counter;
}
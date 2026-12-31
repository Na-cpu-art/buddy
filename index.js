let history = [];
let historyxy = [];
let guess;
let real;
let count = 0;
function randomreal(){
real = String(Math.floor(Math.random()* 999999 )).padStart(6, '0');}
randomreal();
const tbodyEl = document.querySelector('tbody');
const clues = document.querySelector('#clues');

document.getElementById("submit").onclick = function(){

    guess = document.getElementById("input").value;
    console.log(guess);
    console.log(real);
    let numstr = String(guess);

        if (numstr == real){
         clues.classList.add("active")
    }

    if (numstr.length == 6){
    history.push(numstr);
    console.log(history);
    let digit1 = numstr.charAt(0);
    let digit2 = numstr.charAt(1);
    let digit3 = numstr.charAt(2);
    let digit4 = numstr.charAt(3);
    let digit5 = numstr.charAt(4);
    let digit6 = numstr.charAt(5);
    console.log(real);
    let x = 0;
    let y = 0;
    if (digit1 == real.charAt(0)){
        y = y + 1}
    if (digit2 == real.charAt(1)){
        y = y + 1}
    if (digit3 == real.charAt(2)){
        y = y + 1}
    if (digit4 == real.charAt(3)){
        y = y + 1}
    if (digit5 == real.charAt(4)){
        y = y + 1}
    if (digit6 == real.charAt(5)){
        y = y + 1}
     

     let real1 = real.split('1').length - 1;
     let real2 = real.split('2').length - 1;
     let real3 = real.split('3').length - 1;
     let real4 = real.split('4').length - 1;
     let real5 = real.split('5').length - 1;
     let real6 = real.split('6').length - 1;
     let real7 = real.split('7').length - 1;
     let real8 = real.split('8').length - 1;
     let real9 = real.split('9').length - 1;
     let real0 = real.split('0').length - 1;
    
     let num1 = numstr.split('1').length - 1;
     let num2 = numstr.split('2').length - 1;
     let num3 = numstr.split('3').length - 1;
     let num4 = numstr.split('4').length - 1;
     let num5 = numstr.split('5').length - 1;
     let num6 = numstr.split('6').length - 1;
     let num7 = numstr.split('7').length - 1;
     let num8 = numstr.split('8').length - 1;
     let num9 = numstr.split('9').length - 1;
     let num0 = numstr.split('0').length - 1;

    if (num1 <= real1) {
        x = x + Number(num1)
    } else {
        x = x + real1
    }
    if (num2 <= real2) {
        x = x + Number(num2)
    } else {
        x = x + real2
    }
    if (num3 <= real3) {
        x = x + Number(num3)
    } else {
        x = x + real3
    }
    if (num4 <= real4) {
        x = x + Number(num4)
    } else {
        x = x + real4
    }
    if (num5 <= real5) {
        x = x + Number(num5)
    } else {
        x = x + real5
    }
    if (num6 <= real6) {
        x = x + Number(num6)
    } else {
        x = x + real6
    }
    if (num7 <= real7) {
        x = x + Number(num7)
    } else {
        x = x + real7
    }
    if (num8 <= real8) {
        x = x + Number(num8)
    } else {
        x = x + real8
    }
    if (num9 <= real9) {
        x = x + Number(num9)
    } else {
        x = x + real9
    }
    if (num0 <= real0) {
        x = x + Number(num0)
    } else {
        x = x + real0
    }
    historyxy.push(String(x) + ',' + String(y));
    console.log(historyxy)

    tbodyEl.innerHTML += ` 
        <tr>
            <td>${guess}</td>
            <td>${x},${y}</td>
        </tr>
    `;
    count = count + 1;
    console.log(count);
    if (count > 12) {
    randomreal();
    tbodyEl.innerHTML = "";
    historyxy = [];
    history = [];
    count = 0;

}}}

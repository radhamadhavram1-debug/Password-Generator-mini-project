let slider = document.querySelector('#slider');
let rangeValue = document.querySelector('#rangeValue');
let inputBox = document.querySelector('#input');

let genPassword = document.querySelector('.genPassword');

let lowerCase = document.querySelector('#Lowercase');
let upperCase = document.querySelector('#Uppercase');
let numbers = document.querySelector('#Numbers');
let symbols = document.querySelector('#Symbols'); 


slider.addEventListener('input', ()=>{
    rangeValue.innerText = slider.value; 
})

genPassword.addEventListener('click', ()=>{
   // console.log("btn clciked gen")
    inputBox.value = generatePassword(); 
})

let upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lowerChars = "abcdefghijklmnopqrstuwxyz";
let num = "0123456789";
let sym = "~!@#$%^&*"

function generatePassword(){
    let genPass = ""; 
    let allChars = ""; 
    
    allChars += lowerCase.checked ? lowerCase :"";
    allChars += upperCase.checked ? upperCase :"";
    allChars += numbers.checked ? num :"";
    allChars += symbols.checked ? sym :"";

    if(allChars.length == 0){
        return genPass; 
    }

    let i = 1;
    while(i<= slider.value){
         genPass += allChars.charAt(Math.floor((Math.random()*allChars.length)+1));
         i++; 
    }

    return genPass; 
}
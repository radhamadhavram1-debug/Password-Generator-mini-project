let slider = document.querySelector('#slider');
let rangeValue = document.querySelector('#rangeValue');
let input = document.querySelector('#input');
let listItems = Array.from(document.querySelectorAll(".listItem"));


slider.addEventListener('input', ()=>{
     rangeValue.innerText = slider.value; 
})



let numbers = "0123456789";
let upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lowerCase = "abcdefghijklmnopqrstuvwxyz";
let symbols = "!@#$%^&*()";

//  input.value = numbers + upperCase + lowerCase; 

// console.log(numbers[2]); 


// for(li of listItems){
//     console.log(li[1].value); 
// }

listItems.forEach((item) => {
 let checkbox = item.querySelector("input");

    console.log(checkbox.checked);
});
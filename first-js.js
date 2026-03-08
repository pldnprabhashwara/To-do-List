//Javascript variables hosting
//automatic / var / let / const

var myName = "Nayana"
function getOutput(){   // Traditional approach
    console.log(myName)
}

var myName = "menol"
getOutput();

function getNumber(){  // Traditional approach
    const number1 = 12
    const number2 = 15
    console.log(number1 + number2)
}

getNumber();
function getName (){
console.log("Prabhashwra")
}
getName();

//Anonymous Function(we always use variable name for that function)
const name = function (){
    console.log("Ravindra")
}
console.log(name())

//Arrow Function
const getInput = () => {
    console.log("milindu")
}

getInput();


//parameters and arguments
function getLast (name){
    console.log(name)
}
getLast('Ananda');



//Arrow functions are not use in return keyword

const getTotal = (number1, number2) => {
    number1 + 3;
    return number1 + number2;

}
const total = getTotal(10,20)
console.log(total)
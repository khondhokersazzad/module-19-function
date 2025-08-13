//Function for checking even num
function evenNum(num){
  if(num % 2 === 0) {
    return true;
  }
  else{
    return false;
  }
}

let result = evenNum(99);
//console.log(result);

//Function for odd number
function isOdd(num2){
  if(num2 % 2 !== 0){
    return true;
  }
  return false;
}

let result2 = isOdd(76);
console.log(result2);
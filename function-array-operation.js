//19-8

function arrayOperation(num){
  let sum = 0;
  for (let i = 0; i < num.length; i++) {
    sum = sum + num[i];
    
    
  }

  return sum;
  
}
let num1 = [55,66,43,245,67,84];
let arrFunc = arrayOperation(num1);

console.log(arrFunc);

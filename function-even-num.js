//Function for finding even number
function evenNum(params) {
  const arrOfEven = [];
  for(const para of params){
    if(para % 2 ==0){
    arrOfEven.push(para);
  }
  }
  //console.log(arrOfEven);
  return arrOfEven;
  
}
let arr = [4,6443,654,2345,677,55,456]
let result = evenNum(arr);

//----------------------------------//
//Function for sum of Number from Array
function sumOfNumber(numbers){
  let sum = 0;
  for(let num of numbers){
    if (num % 2 === 0) {
      sum = sum + num;
    }
  }
  console.log(sum);
  return sum;
}
let arr2 = [4556,38949,34450,4438,2349,3450,5554,7790]
let sum = sumOfNumber(arr2);



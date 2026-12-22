// 1. Print every number between 20 and 100 (inclusive) that is divisible by 3.
//    Expected: 21, 24, 27 ... 99 (27 numbers)

for(let num=20; num<=100; num++) {
  if(num%3===0){
    console.log(num)
  }
}


// 2. Find the class average of the following test scores, rounded to one decimal place.
//    Expected: 85.4
var scores = [88, 84, 100, 92, 70, 76, 76, 84, 86, 98];
let scoresSum = 0;
scores.forEach(score => {
  scoresSum+=score
})
const avg = scoresSum/scores.length
const rounded = (Math.round(avg*10))/10;
console.log(rounded)

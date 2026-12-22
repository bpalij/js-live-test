// 1. Change every lowercase i that refers to yourself in the sentence below to an uppercase I.
//    Careful not to change the i inside other words (like pair).
//    Expected: When I went to the mall I bought a pair of shoes.
var sentence = 'When i went to the mall i bought a pair of shoes.';

const replaceI = (str) => {
  const words = sentence.split(" ");
  const newWords = words.map((word) => word==='i' ? 'I' : word);
  return newWords.join(' ');
}

console.log(replaceI(sentence));


// 2. Count how many times the letter a appears in the text below. Count both upper and lower case A's.
//    Expected: 13
var text = 'A lazy cat sat on a warm mat and Anna ate an apple.';

const countA = (str) => {
  let counter = 0;
  for(let i=0; i<text.length; i++){
    if(str[i] === 'a' || str[i === 'A']){
      counter++
    }
  }
  return counter;
}

console.log(countA(text));

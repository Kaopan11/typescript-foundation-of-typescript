function sumEvenNumbers(numbers: number[]): number {
  //Start Coding Here
  let sum = 0;
  for(let i=0;i<numbers.length;i++){
    console.log(numbers[i])
    if(numbers[i]%2 === 0){
      sum = numbers[i] + sum
      console.log(sum)
    }

    console.log(sum)
  }
  return sum
}

console.log(sumEvenNumbers([1, 2, 3, 4, 5, 6])); // 12
console.log(sumEvenNumbers([11, 13, 15])); // 0

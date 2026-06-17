function sumEvenNumbers(numbers: number[]): number {
  //Start Coding Here
  const  filterEvenNumber = numbers.filter((num) => {
    if (num % 2 === 0) {
      return true;
    }
    else {
      return false;
    }
  })

  const sumTotal = filterEvenNumber.reduce((acc, curr) => {
    return acc + curr;
  }, 0)

  return sumTotal;
}

console.log(sumEvenNumbers([1, 2, 3, 4, 5, 6])); // 12
console.log(sumEvenNumbers([11, 13, 15])); // 0

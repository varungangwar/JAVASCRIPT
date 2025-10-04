//for of loop {array specific}

const arr = [10, 20, 30, 40, 50];

for (let num of arr) {
  console.log(num);
}

//for in loop {object specific}

const obj = {
  name: "John",
  age: 30,
  city: "New York",
};

for (let key in obj) {
  console.log(key + ": " + obj[key]);
}

//for each loop

const codingninjas = ["A", "B", "C", "D", "E"];

codingninjas.forEach((element, index) => {
  console.log(index + ": " + element);
});

//filter oprations

const nums = [10, 15, 20, 25, 30, 35, 40];

const newnums = nums.filter( (num) => num>20)
console.log(newnums);


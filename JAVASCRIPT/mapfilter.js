const nums = [10, 15, 20, 25, 30, 35, 40];

const newnums = nums
           .map( (nums) => nums*2)
           .map( (num) => num+10)
           .filter( (num) => num>50)

console.log(newnums);

// chaining of map and filter functions


//reduce function

const arr = [1,2,3,4,5];

const sum = arr.reduce( (accumulator, currentvalue) => accumulator + currentvalue , 0); // 0 is the initial value of accumulator

console.log(sum);


const shoppingcart = [
     {productname: "Laptop", price: 50000},
     {productname: "Phone", price: 20000},
     {productname: "Tablet", price: 30000},
];

const totalbill =shoppingcart.reduce( (acc,item) => acc+ item.price, 0); // 0 is the initial value of accumulator

console.log(totalbill);
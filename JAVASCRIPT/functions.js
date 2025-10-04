function f1(){
     console.log("f1");
};

f1();


const user ={
     username:"vg",
     price: 999,

     welcomeuser: function(){
          console.log(`${this.username} , welcome to the site`); // this keyword refers to the current object
     }
}
user.welcomeuser();

//this keyword can be only used in objetcs not in regular functions

const user2 = () => {
     // this is arrow function
     let username="vg2";
     console.log(this.username); // this will be undefined
     console.log(username); // this will be "vg2"
}


const add = (a,b) => {
     return a+b;
}

const add1 = (a,b) => a+b; // if there is only one line of code we can skip the return keyword and curly braces
const add2 = (a,b) => (a+b); // if we want to return an object we need to wrap it in parentheses

// immediately invoked function expression (IIFE)
(function(){
     console.log("IIFE");
})();



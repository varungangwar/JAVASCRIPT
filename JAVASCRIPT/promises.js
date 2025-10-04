//promises are the object which represent the eventual completion or failure of an asynchronous operation and its resulting value

//states of promises
//1.pending
//2.fulfilled
//3.rejected


const promiseone = new Promise(function(resolve,reject){
     //do an asynchronous operation

     setTimeout(() => {
        //operation completed successfully
        console.log("operation completed successfully")
        resolve();
     }, 2000);
})

promiseone.then(function(){
     console.log("promise consumed");
})

promisetwo = new Promise(function(resolve,reject){
     setTimeout(() => {
          console.log("asyn task 2");
          resolve();
},1000)}).then(function(){
     console.log("promise 2 consumed");
})

const promisethree = new Promise(function(resolve,reject){
     setTimeout(() => {
          resolve({user:"varungangwar",age:21});
},1000)
})

promisethree.then(function(user){
     console.log(user);
})

const promisefour = new Promise(function(resolve,reject){
     setTimeout(() => {
          let error = true;
          if(!error){
               resolve({user:"varungangwar",age:21});
          }
          else{
               reject("error: something went wrong");
          }
},1000)})

promisefour.then(function(user){
     console.log(user);
}).catch(function(error){
     console.log(error);
}).finally(function(){
     console.log("promise four is settled");
})

const promisefive = new Promise(function(resolve,reject){
      setTimeout(() => {
          let error = true;
          if(!error){
               resolve({user:"varungangwar",age:21});
          }
          else{
               reject("error: something went wrong");
          }
},1000)})

async function consumePromiseFive(){
     try{
          const user = await promisefive;
          console.log(user);
     }catch(error){
          console.log(error);
     }finally{
          console.log("promise five is settled");
     }
}

consumePromiseFive();




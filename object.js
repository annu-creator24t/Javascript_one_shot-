// object is kind of like map/Dictinary wherenwe have key value pairs
// object is key value pairs
var details=["Raghav",24,92.5,false]

details[0]="rohan";

let x={
    name:"Raghav",
    age:24,
    percentage:92.5,
    isMarried:false
};
console.log(x);

// 1st way
x['age']=30;
console.log(x['age']);

// 2nd way
x.age=40;
console.log(x.age);
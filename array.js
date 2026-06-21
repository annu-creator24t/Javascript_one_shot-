arr=[1,6,8,3];
console.log(arr);
arr.push(0);        //add at last
console.log(arr);
arr.pop();           // removes last element
console.log(arr);
arr.unshift(2);    // add at first
console.log(arr);
arr.shift();         // removes first element
console.log(arr);


// After creating const array of specific datatype we cant change the datatype,we can update the values within it.
const a=5;
console.log(a);
a='raghav';
console.log(a);  // it throw err
a=[4,6,4,3];
console.log(a);  // it throw err

//we can make the arrya of collection of different datatype

// ForOf Loop
for(let ele of arr){
    console.log(ele);
}

// Gives index as second parameter
arr.forEach((ele, idx)=>{
    console.log(idx);
});


// Does not modify original array
for(let ele of arr){
    ele *= 2;
}

//   for                                For of
// Can access index                  Cannot directly access index
// can modify original array         Gives index as second parameter
//                                   Does NOT modify original array


// for each loop - it is similar to for of loop but in for each we can pass index vaue as well
brr=[3,7,3,8,0,2];
brr.forEach((ele,i) =>{
    console.log(ele,i)
});
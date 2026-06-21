// single parameter
function OnetoN(){
  for(let i=1;i<=navigation;i++){
    console.log(i);
  }  
  console.log();
}

OnetoN(5);
OnetoN(10);

// Multiple parameter
function eqn(a,b){
    return Math.abs(a*a*a) + Math.abs(b*b*b);
}
console.log(eqn(2,4));

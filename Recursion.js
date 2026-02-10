// problem: how to print 1+2+3+ ... +n 

// ===========usgin forloop============
let total = 0;
let n = 3;

for (let i=1; i<=n; i++){
    total += i;
}

console.log(total);

// ===========usgin recursive way============
function sum(n){
    if(n === 0){
        return 0;
    }else{
        return sum(n-1) + n;
    }
}

console.log(sum(3));
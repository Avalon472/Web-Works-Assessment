//fibonnacci can start with either 0,1 or 1,1
//based on the provided example, I've gone with 1,1
//this could be altered by adding another base case
function fib(n){
    if (n<=1)
        return 1
    else
        return fib(n-1) + fib(n-2)
}

let userinput = Number(prompt("Please enter a number: "))
let result = fib(userinput)
console.log(result)
alert(userinput + "th Fibonnacci number: " + result)
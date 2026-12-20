const accountId = 12345 // it is constant can not be reinitialized
let accountEmail = "kesar@google.com" // it is variable and can be reinitialized
var accountPassword = "1234" //this is the old way of defining variable and not used now
//var is not used now because during the var ... the variable scope was undefined due to this variable value keeps on changing whenever the same variable name is used 
accountCity ="gorakhpur" // without uing let and const . Code will work but this is not the way to write the code
let accountState; // value is undefined
console.table([accountId , accountEmail ,accountPassword ,accountCity ,accountState]);

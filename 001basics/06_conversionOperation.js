let val =   "33 "

console.log(val)
console.log(typeof val) // data type => String
console.log(typeof (val)) // data type => String
// both ways are correct for doing typeof

// type conversion //
let val2 = Number(val)
console.log(typeof val2)
console.log(val2)

//converting to numbers//
// "33" => 33 [type is Number]
// "33abc" => NaN => NotaNumber [type is Number]
// null => 0 [ type - number]
// undefined => NaN [type-Number]
// true => 1 // false => 0

//converting to boolean //
let isLoggedIn = "  "
console.log(isLoggedIn)
console.log(typeof isLoggedIn)

let newLogIn = Boolean(isLoggedIn)
console.log(newLogIn)
console.log(typeof newLogIn )


//these are the values and the type of all are boolean
// 1 => true ; 0 => false
// "" => false
// "  " => true
// "kesar" => true


//converting to String //
let num = 28 
console.log(num)
console.log(typeof num )
let  newNum = String( num)
console.log(newNum)
console.log(typeof newNum )
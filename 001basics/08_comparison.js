// // comparison in one data type only //
// console.log(2>1);
// console.log(2>=1);
// console.log(2<1);
// console.log(2<=1);
// console.log(2==1);

// // comparison from one data type to another
// // we should not prefer this comparison becaus this is not the right way
// console.log("2" > 1) //string is automatically converted into number during comparesion
// console.log(2 > "1")

 // // we shold not prefer comparison from one data type to another
// console.log(null > 0)
// console.log (null >= 0)
// console.log (null < 0)
// console.log (null >= 0)
// console.log (null == 0)
 
 // //NOTE : the reason is that an equality check == and comparison > < >= <= work differently.
//       comparison converts null to a number , treating it as 0.
//       that is why null >= 0 is true and null > 0 is false.

// // we shold not prefer this type of comparison
// console.log (undefined == 0); //false
// console.log (undefined > 0); //false
// console.log (undefined < 0); //false
// console.log (undefined >= 0); //false
// console.log (undefined <= 0); //false

// // STRICT CHECK [ === ] => both value and data type is checked
//      No two vaue with different data type will be compared
 
console.log("2"===2)
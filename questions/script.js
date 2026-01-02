
// 1. Write a JavaScript function to check whether an `input` is an array or not.
// Test Data :
// console.log(is_array('w3resource'));
// console.log(is_array([1, 2, 4, 0]));
// false
// true

// function is_array(input){
//     if(typeof input ==="object"){
//         if(input.push){
//         return true
//     }
//     }
//         return false
// }

// console.log(is_array([1,2,3,4,5]))
// console.log(is_array({name:"dipali",age:20}))

// 2. Write a JavaScript function to clone an array.
// Test Data :
// console.log(array_Clone([1, 2, 4, 0]));
// console.log(array_Clone([1, 2, [4, 0]]));
// [1, 2, 4, 0]
// [1, 2, [4, 0]]

// function array_clone(arr){
//   let clone = []
//   for(let i= 0; i<=arr.length-1;i++){
//     let element = arr[i]
//     if(typeof(element) === "object"){
//         let inner = []
//         for(let j=0; j<=element.length-1;j++){
//             inner.push(element[j])
//         }
//        clone.push(inner)
//     }
//         clone.push(element)
// }
// console.log(clone);
// }

//array_clone([1,2,4,0])
//array_clone([1,2,[4,0]])



// 3. Write a JavaScript function to get the first element of an array. Passing the parameter 'n' will return the first 'n' elements of the array.
// Test Data :
// console.log(first([7, 9, 0, -2]));
// console.log(first([],3));
// console.log(first([7, 9, 0, -2],3));
// console.log(first([7, 9, 0, -2],6));
// console.log(first([7, 9, 0, -2],-3));
// Expected Output :
// 7
// []
// [7, 9, 0]
// [7, 9, 0, -2]
// []

// function first(arr,n){
//   if(n === undefined ){
//       let i = arr[0]
//       console.log(i);
//   }else{
//     let element = []
//     if(n>arr.length){
//     for(let i=0;i<=arr.length-1;i++){
//         element.push(arr[i])
//     }
// }else{
//     for(let i=0;i<=n-1;i++){
//         element.push(arr[i])
//     }
// }
//     console.log(element)
//   }

// }

// first([7,9,0,-2]);
// first([],3);
// first([7,9,0,-2],3);
// first([7,9,0,-2],6);
// first([7,9,0,-2],-3);



// 4. Write a JavaScript function to get the last element of an array. Passing the parameter 'n' will return the last 'n' elements of the array.
// Test Data :
// console.log(last([7, 9, 0, -2]));
// console.log(last([7, 9, 0, -2],3));
// console.log(last([7, 9, 0, -2],6));
// Expected Output :
// -2
// [9, 0, -2]
// [7, 9, 0, -2]

// function last(arr,n){
//   if(n === undefined ){
//     let j= arr.length-1
//       let i = arr[j]
//       console.log(i);
//   }else{
//   let element = []
//   if(n>arr.length-1){
//   for(let i=arr.length-1; i>=0;i--){
//     element.unshift(arr[i])
//   }
// }else{
//   for(let i=arr.length-1;i>=arr.length-n;i--){
//     element.unshift(arr[i])
//   }
// }
//   console.log(element)
// }
// }

// last([7,9,0,-2])
// last([7,9,0,-2],3)
// last([7,9,0,-2],6)
// last([1,2,3,4,5],2)
// last([1,2,3,4,5],4)


// 5. Write a simple JavaScript program to join all elements of the following array into a string.
// Sample array : myColor = ["Red", "Green", "White", "Black"];
// Expected Output :
// "Red,Green,White,Black"
// "Red,Green,White,Black"
// "Red+Green+White+Black"

// let myColor = ["Red","Green","White","Black"]

// let str = " "
// let output = 0
// for(let i=0;i<=myColor.length-1;i++){
//   str=str+myColor[i]
//   if(i<myColor.length-1){
//     str = str + ","
//   }
// }
// str = `"${str}"`
// console.log(str)


// 6. Write a JavaScript program that accepts a number as input and inserts dashes (-) between each even number. For example if you accept 025468 the output should be 0-254-6-8.

let num = 25468
let empty = []
while(num != 0 ){
  let ld = num % 10
  empty.push(ld)
  num = Math.floor(num/10)
}
//console.log(empty)

let str = " "
for(let i=empty.length-1; i>=0;i--){
 //console.log(empty[i]);
str = str + empty[i]
 if(empty[i]%2 === 0 && empty[i-1]%2 ===0){
  str+= "-"
 }
}
console.log(str)




// 7. Write a JavaScript program to sort the items of an array.
// Sample array : var arr1 = [-3, 8, 7, 6, 5, -4, 3, 2, 1   ];
// Sample Output : -4,-3,1,2,3,5,6,7,8

let arr= [-3, 8, 7, 6, 5, -4, 3, 2, 1 ]
for(let i=0;i<=arr.length-1;i++){
 for(let j=i+1;j<=arr.length-1;j++){
    if(arr[i]>arr[j]){
      let temp = arr[i];
      arr[i] = arr[j]
      arr[j]=temp
    }
 }
}
let s=" "
for(let i=0;i<arr.length-1;i++){
  s = s + arr[i] + " "
}

console.log(s)


// 8. Write a JavaScript program to find the most frequent item in an array.
// Sample array : var arr1=[3, 'a', 'a', 'a', 2, 3, 'a', 3, 'a', 2, 4, 9, 3];
// Sample Output : a ( 5 times )

// let arr = [3, 'a', 'a', 'a', 2, 3, 'a', 3, 'a', 2, 4, 9, 3]
// let freq={}
// let maxcount = 0;
// let maxItem ;

// for(let i=0;i<=arr.length-1;i++){
//   let item = arr[i];

//   if(freq[item]){
//     freq[item]++
//   }else{
//     freq[item] =1;
//   }

//   if(freq[item]>maxcount){
//     maxcount = freq[item]
//     maxItem = item
//   }
// }
// console.log(`${maxItem} ( ${maxcount} times)`)


// 9. Write a JavaScript program that accepts a string as input and swaps the case of each character. For example if you input 'The Quick Brown Fox' the output should be 'tHE qUICK bROWN fOX'.

let string = "The Quick Brown Fox ";
let result = " ";
for(let i=0;i<=string.length-1;i++){
  let ch = str[i];
 let capital = "ABCDEFGHIJKLMNOPQRSTWXYZ";
 let small = "abcdefghijklmnopqrstuvwxyz";
 for(let i=0;i<=capital.length-1;i++){
  
 if(ch===capital[i]){

 }
 }
}
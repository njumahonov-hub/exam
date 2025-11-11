// 1-masala

// function arrfunc(arr) {
//   arr.sort((a, b) => a - b);
//   let result = [];
//   let left = 0;                 
//   let right = arr.length - 1;  
//   while (left <= right) {
//     if (right >= left) result.push(arr[right--]);
//     if (left <= right) result.push(arr[left++]);
//   }
//   return result;
// }

// console.log(arrfunc([3, 1, 4, 1, 5, 9, 2]));


// 2-masala

// function strfunc(str) {

// let arr= str.split(" ")
// let res=[]
// for (const element of arr) {
//     if(element == element){
//         res.push(element)
//     }
// }
// let newset=[...new Set(res)]
// return newset
// }
// console.log(strfunc("apple banana apple orange banana orange grape"));

// 3-masala

// function arrfunc(arr) {
//   let maxlengt = arr[0];
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i].length > maxlengt.length) {
//       maxlengt = arr[i];
//     }
//   }

//   return maxlengt;
// }
// console.log(arrfunc(["apple", "banana", "grapefruit", "kiwi"]));

// 4-masala

// function strfunc(str,num) {
//     let res=""
// for (let i = 0; i <num; i++) {
//     res+=str
// }
// return res
// }
// console.log(strfunc("salom",3));

// 5-masala

// function arrfunc(arr1,arr2) {

//     let res=[]
//     for (let i = 0; i < arr1.length; i++) {
//        if(arr2.includes(arr1[i])){
//         res.push(arr1[i])
//        }

//     }
//     return res
// }
// console.log(arrfunc([1,2,3,4,5],[4,5,6,7,8]));

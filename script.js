//for-of loop

let str = "JavaScript";

let size = 0;
for(let val of str) {
    console.log("val =",val);
    size++;
}

console.log("string size =", size);

// //for-in loop

// let student = {
//     name: "Eepsa Ranjan",
//     age: 20,
//     cgpa: 8.5,
//     isPass: true,
// };

// for(let key in student) {
//     console.log("key =",key, "value =",student[key]);
// }
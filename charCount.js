// function charCountJunior(str) {
//   let result = {}

//   for (let i = 0; i < str.length; i++) {
//     const char = str[i].toLowerCase();

//     console.log("Result Char", result[char]);
//     if (result[char] > 0) {
//       result[char]++;
//     } else {
//       result[char] = 1;
//     }
//   }

//   return result
// }

function charCountSenior(str) {
    const result = {};
    
    for (const char of str) {
        // If result[char] exists, add 1. If it's undefined, default it to 0 and add 1.
        result[char] = ++result[char] || 1;
    } 

    return result;
}

// console.log(charCountJunior("aaabbcddd"))
console.log(charCountSenior("aaabbcddd"))
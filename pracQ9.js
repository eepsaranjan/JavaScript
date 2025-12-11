let prices=[250, 645, 300, 900, 50];
let i=0;
for(let val of prices){
    i++;
    let off=val/10;
    prices[i]=prices[i]-off;
    console.log(`Value after offer = ${prices[i]}`);
}

// for(let i=0;i<prices.length;i++){
//     let off=prices[i]/10;
//     prices[i]-=off;
// }
// console.log(items);
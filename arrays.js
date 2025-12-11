let marks = [97, 82, 75, 64, 36];
console.log(marks);
console.log(marks.length);

let heroes = ["ironman", "thor", "hulk", "spiderman", "antman", "batman"];
//console.log(heroes);
for(let i=0; i<heroes.length; i++){
    console.log(heroes[i]);
}
console.log("\n");

// for of
for(let hero of heroes){
    console.log(hero);
}
console.log("\n");
for(let hero of heroes){
    console.log(hero.toUpperCase());
}
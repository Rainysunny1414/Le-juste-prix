//étape 1

console.log("Juste prix prêt !");

//étape 2

const playerName = prompt("Ton Prénom?");
alert(`Bienvenue ${playerName} ! Trouve le prix entre 1 et 100.`);

//étape 3

const rightPrice = Math.ceil(Math.random() * 100);

//étape 4 & 6
let proposedPrice = 0
let tryCount = 0
while (proposedPrice !== rightPrice) {
   
    proposedPrice = Number(prompt("Ton prix ? (Entre 1 et 100)"));

    //étape 5

    if (proposedPrice < rightPrice) {
        alert("C'est plus !");
    } else if (proposedPrice > rightPrice) {
        alert("C'est moins !");
    }
    
    tryCount++;
}

//étape 7 & 8

alert(`Bravo ${playerName} tu as trouvé ${rightPrice} en ${tryCount} essais !`);
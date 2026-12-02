const choix = ["pierre", "feuille", "ciseaux"];

// Le joueur choisit son signe
const choixJoueur = prompt("Choisis : pierre, feuille ou ciseaux").toLowerCase();

// L'ordi choisit son signe
const choixOrdi = choix[Math.floor(Math.random() * choix.length)];
  console.log(choixOrdi)

if (choixOrdi === choixJoueur) {
  console.log("Egalité");
}
else if (choixJoueur[0] && choixOrdi[2]){
  console.log("Victoire")
}
else if (choixJoueur[1] && choixOrdi[0]){
  console.log("Victoire")
}
else if (choixJoueur[2] && choixOrdi[1]){
  console.log("Victoire")
}
else if (choixJoueur[0] && choixOrdi[1]){
  console.log("Défaite")
}
else if (choixJoueur[1] && choixOrdi[2]){
  console.log("Défaite")
}
else if (choixJoueur[2] && choixOrdi[0]){
  console.log("Défaite")
}

////////////////////////////////////////////////////
//                      EXO1                      //
////////////////////////////////////////////////////  


// Partie 1 : Portée de var
for (var i = 0; i < 3; i++) {
// Rien
}
console.log("Valeur de ",i," après la boucle avec var :", i);
// Qu'affiche le console.log et pourquoi ?
//Elle affiche : "Valeur de  3  après la boucle avec var : 3"

// Partie 2 : Portée de let
for (let j = 0; j < 3; j++) {
// Rien
}
//console.log("Valeur de j après la boucle avec let :", j);
// Que se passerait-il si on décommentait cette ligne ?
// Ici y r qui s'affiche 

// Partie 3 : Const
const MA_VARIABLE = 5;
//MA_VARIABLE = 10;
console.log(MA_VARIABLE)
// Si on décommente cette ligne, que se passe-t-il ?
//si on modifie la variable const c'est une erreur 


////////////////////////////////////////////////////
//                      EXO2                      //
////////////////////////////////////////////////////  


// Fonction AVEC return (pour un résultat utilisable)
const f = (x) => { // x est l'entrée
return 2 * x + 1; // Le résultat est renvoyé
};
const resultat = f(5); // resultat = 11
console.log("Le resultat est de",resultat)
// Fonction SANS return (pour un effet de bord)
const afficher = (message) => {
console.log(message); // Affiche directement, ne renvoie rien.
// La fonction retourne implicitement 'undefined'.
};
afficher("Hello !");



////////////////////////////////////////////////////
//                      EXO3                      //
////////////////////////////////////////////////////  


const calculerTTC=(prixHT, tauxTVA) => prixHT*(1+(tauxTVA/100))
//console.log(calculerTTC(100,20))


function formaterMonetaire(prix) {
    return `${prix} €`}

//console.log(formaterMonetaire(120))

const  afficherProduit=(HT, TVA) => formaterMonetaire(calculerTTC(HT,TVA))
 
console.log("Le prix TTC est de ",afficherProduit(200,20)," pour 200 € de HT ,avec 20% de TVA");


////////////////////////////////////////////////////
//                      EXO4                      //
////////////////////////////////////////////////////  

function enregistrerPreferences(couleur, taille){
    localStorage.stringify(`Ma couleur est ${couleur} et ma taille est ${taille}`)
}



///    navigator.geolocation.getCurrentPosition(
///    (position) => {
///        /* Success callback */
///        console.log("success");
///        
///    },
///    (error) => { /* Error callback */ }
///    );
///
///    function obtenirPositionAsync() {
///        new Promise((resolve, reject) => {
///
///        })
///    }

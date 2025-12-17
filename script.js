
////////////////////////////////////////////////////
//                      EXO1                      //
////////////////////////////////////////////////////  
function activerDarkMode() {
    localStorage.setItem("user_theme", "true");
}

////////////////////////////////////////////////////
//                      EXO2                      //
////////////////////////////////////////////////////  
function chargerTheme() {
    const data = localStorage.getItem("user_theme");
    if (data == "true") {
        return true;
    } else {
        return false;
    }
}

////////////////////////////////////////////////////
//                      EXO3                      //
////////////////////////////////////////////////////  
function reinitialiserPreferences() {
    localStorage.removeItem("user_theme");
}

////////////////////////////////////////////////////
//                      EXO4                      //
////////////////////////////////////////////////////
function sauvegarderThemeDebutante(isDark) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let va;  
            if (isDark === true) {
                va = "dark"; 
                resolve("Tâche terminée avec succès!");
            } else {
                va = "light"; 
                reject("Tâche échouée!");
            }
            localStorage.setItem("user_theme", va);
        }, 2000);
    });
}


function chargerThemeAsync() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const data = localStorage.getItem("user_theme");
            if (data === "true") {
                resolve(true);
            } else {
                reject(false);
            }
        }, 1000);
    });
}
////////////////////////////////////////////////////
//                      EXO5                      //
////////////////////////////////////////////////////
async function basculerThemeGlobal(isDark) {
try {
    const data = await sauvegarderThemeAsync(isDark)
    if (data === "true"){
        console.log("La sauvegarde a reussi"); 
                        } 
    } 
catch (error) {
console.error("La sauvegarde n'a pas reussis:", error);
              }
}

////////////////////////////////////////////////////
//                      EXO6                      //
////////////////////////////////////////////////////
function demanderReinitialisation() {
    return new Promise((resolve, reject) => {
        const data = localStorage.getItem("user_theme");
        setTimeout(() => {
            if (data) {
                resolve("Confirmation nécessaire");
            } else {
                reject("Rien à réinitialiser");
            }
        }, 1000);
    });
}

////////////////////////////////////////////////////
//                      EXO7                      //
////////////////////////////////////////////////////
async function mainReinit() {
    try {
        const data = await demanderReinitialisation();
        if (data){
                localStorage.removeItem("user_theme");            
        }
    } catch (error) {
        console.error("Erreur",error);
    }
}



////////////////////////////////////////////////////
//                      EXO1                      //
////////////////////////////////////////////////////
function getPanier() {
    const panier = localStorage.getItem("panier");
    if (panier) {
        return JSON.parse(panier);
    } else {
        return [];
    }
}

////////////////////////////////////////////////////
//                      EXO2                      //
////////////////////////////////////////////////////
function ajouterArticle(article) {
    const panier = getPanier();
    panier.push(article);
    localStorage.setItem("panier", JSON.stringify(panier));
}

////////////////////////////////////////////////////
//                      EXO3                      //
////////////////////////////////////////////////////
function viderPanier() {
    localStorage.clear();
    console.log("Commande validée et le stock est effacé");
}


////////////////////////////////////////////////////
//                      EXO4                      //
////////////////////////////////////////////////////
function chargerPanierAsync() {
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            const panier = localStorage.getItem("panier");
            if (panier) {
                resolve(JSON.parse(panier));
            } else {
                reject([]);
            }
        }, 1000);
    });
}

function sauvegarderPanierAsync(panier) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            for (let i = 0; i < panier.length; i++) {
                if (panier[i].prix <= 0) {
                    reject("Panier non sauvegardé");
                }
            }
            localStorage.setItem("panier", JSON.stringify(panier));
            resolve("Panier sauvegarde");
        }, 1000);
    });
}

////////////////////////////////////////////////////
//                      EXO5                      //
////////////////////////////////////////////////////
async function finaliserAchatAsync() {
    try {
        const panier = await chargerPanierAsync();    
        const data = await sauvegarderPanierAsync(panier);
        if(data){
            console.log("Achat finaliset transaction securise");
    }
        
    } catch (error) {
        console.error("Erreur", error);
    }
}



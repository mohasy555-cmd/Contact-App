const prenom = document.getElementById("prenom");
const nom = document.querySelector("#nom");
const tel = document.getElementById("telephone");
const id = document.getElementById("id");
const btnAjout = document.getElementById("btn-ajout");
const liste = document.getElementsByTagName("tbody")[0];
//let numero=0;
let tabcontact = [];
const recherche = document.getElementById("recherche");
const btnPrecedent = document.getElementById("precedent");
const btnSuivant = document.getElementById("suivant");
recherche.addEventListener("keyup", () => {
    page = 1;
    lister();
});

let page = 1;
let elementsParPage = 5;
// blur s'applique a la sortit d un champ
//onblur <- sortie de champ
//onkeyup <- appui de touche du clavier
tel.addEventListener("blur", () => verifTel());
tel.addEventListener("keyup", () => verifTel());
nom.addEventListener("keyup",(e) =>{
   if((e.key>='a' && e.key<='z') || (e.key>='A' && e.key<='Z')){
    nom.style.borderColor="grey";
   }
   else{
    nom.style.borderColor="red";
   }
})

function verifTel() {
    //isNaN est un boolen
    if (isNaN(tel.value) == false && tel.value.length == 9) {
        tel.style.borderColor = "grey";
    }
    else {
        tel.style.borderColor = "red";


    }
}
btnAjout.onclick = function () {
    //VERIFIER QUE TOUS LES CHAMPS SONT REMPLIS
    if (prenom.value.trim() == "" || nom.value.trim() == "" || tel.value.trim() == "") {
        alert('tous les champs sont obligatoires');
    }
    // AJOUT DES ELEMENTS DANS LE TABLEAU
    else {
        //numero++;
        let c = {
            prenom: prenom.value.trim(),
            nom: nom.value.trim(),
            tel: tel.value.trim()
        };
        // si le champs id est vide ,on est en mode ajout
        if (id.value == "") {
            tabcontact.push(c);
        }
        else {
            tabcontact[id.value] = c;
            id.value = "";
            btnAjout.innerText = "Ajouter";
        }
        // Appelle de la fonction lister pour raffraichir le tableau HTML
        lister();
        // VIDER LES CHAMPS
        prenom.value = "";
        nom.value = "";
        tel.value = "";
    }

}
function supprimer(indice) {
    if (confirm("Voulez vous supprimer ce contact")) {
        //splice permet de supprimer un ou des elements a partir de l'indice
        tabcontact.splice(indice, 1);
        lister();
    }

}
function lister() {

    liste.innerHTML = "";

    // récupération texte recherche
    let mot = recherche.value.toLowerCase();

    // filtrage des contacts
    let resultat = tabcontact.filter(contact =>
        contact.prenom.toLowerCase().includes(mot) ||
        contact.nom.toLowerCase().includes(mot) ||
        contact.tel.includes(mot)
    );

    // pagination
    let debut = (page - 1) * elementsParPage;
    let fin = debut + elementsParPage;

    let contactsPage = resultat.slice(debut, fin);

    contactsPage.forEach((element, index) => {

        let vraiIndex = tabcontact.indexOf(element);

        liste.innerHTML += `
            <tr>
                <td>${debut + index + 1}</td>
                <td>${element.prenom}</td>
                <td>${element.nom}</td>
                <td>${element.tel}</td>
                <td>
                    <button class="btn btn-sm btn-outline-warning"
                        onclick="modifier('${vraiIndex}')">
                        ✏
                    </button>

                    <button class="btn btn-sm btn-outline-danger"
                        onclick="supprimer('${vraiIndex}')">
                        ❌
                    </button>
                </td>
            </tr>
        `;
    });

    // désactivation boutons
    btnPrecedent.disabled = page == 1;
    btnSuivant.disabled = fin >= resultat.length;
}
function modifier(indice) {
    //ici on fait le remplissage du formulaire apres un clic du boutton modifier sur une ligne (indice) du tableau
    prenom.value = tabcontact[indice].prenom;
    nom.value = tabcontact[indice].nom;
    tel.value = tabcontact[indice].tel;
    id.value = indice;
    //innerText pour changer le texte
    btnAjout.innerText = "Modifier";
}
btnSuivant.addEventListener("click", () => {

    let mot = recherche.value.toLowerCase();

    let resultat = tabcontact.filter(contact =>
        contact.prenom.toLowerCase().includes(mot) ||
        contact.nom.toLowerCase().includes(mot) ||
        contact.tel.includes(mot)
    );

    if (page * elementsParPage < resultat.length) {
        page++;
        lister();
    }
});

btnPrecedent.addEventListener("click", () => {
    if (page > 1) {
        page--;
        lister();
    }
});
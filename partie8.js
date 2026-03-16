// 1) Getter / Setter
class Article {
  constructor(nom, prix) {
    this.nom = nom;
    this.prix = prix;
  }

  set prix(v) {
    if (v < 0) throw new Error("Prix invalide");
    this._prix = v;
  }

  get prix() {
    return this._prix;
  }
}

const a = new Article("Stylo", 10);
console.log(a.prix);


// 2) Méthode statique
class Livre {
  constructor(titre, auteur, prix) {
    this.titre = titre;
    this.auteur = auteur;
    this.prix = prix;
  }

  static fromJSON(json) {
    const obj = JSON.parse(json);
    return new Livre(obj.titre, obj.auteur, obj.prix);
  }
}

const json = '{"titre":"JavaScript","auteur":"Ali","prix":150}';
const livre1 = Livre.fromJSON(json);
console.log(livre1);


// 3) Polymorphisme
class Paiement {
  effectuer() {
    console.log("Paiement effectué");
  }
}

class PaiementCarte extends Paiement {
  effectuer() {
    console.log("Paiement par carte");
  }
}

class PaiementCash extends Paiement {
  effectuer() {
    console.log("Paiement en espèces");
  }
}

const p1 = new PaiementCarte();
const p2 = new PaiementCash();

p1.effectuer();
p2.effectuer();


// 4) Composition
class Catalogue {
  constructor() {
    this.livres = [];
  }

  ajouterLivre(livre) {
    this.livres.push(livre);
  }

  afficherLivres() {
    for (const l of this.livres) {
      console.log(l.titre + " - " + l.categorie);
    }
  }
}

class LivreCat {
  constructor(titre, categorie) {
    this.titre = titre;
    this.categorie = categorie;
  }
}

const l1 = new LivreCat("HTML", "Programmation");
const l2 = new LivreCat("CSS", "Programmation");

const catalogue = new Catalogue();
catalogue.ajouterLivre(l1);
catalogue.ajouterLivre(l2);

catalogue.afficherLivres();
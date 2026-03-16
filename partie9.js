// 1) Classe vs Instance

class Personne {
  constructor(nom) {
    this.nom = nom;
  }

  parler() {
    console.log("Bonjour je suis " + this.nom);
  }
}

const p1 = new Personne("Ali"); // instance
p1.parler();


// 2) Encapsulation avec champ privé

class Compte {
  #solde = 0;

  constructor(soldeInitial) {
    if (soldeInitial < 0) throw new Error("Solde invalide");
    this.#solde = soldeInitial;
  }

  get solde() {
    return this.#solde;
  }

  deposer(montant) {
    if (montant <= 0) throw new Error("Montant invalide");
    this.#solde += montant;
  }
}

const c = new Compte(100);
c.deposer(50);
console.log(c.solde);


// 3) Héritage avec extends

class Animal {
  parler() {
    console.log("L'animal fait un bruit");
  }
}

class Chien extends Animal {
  parler() {
    console.log("Le chien aboie");
  }
}

const a = new Animal();
const d = new Chien();

a.parler();
d.parler();


// 4) Composition

class Moteur {
  demarrer() {
    console.log("Moteur démarré");
  }
}

class Voiture {
  constructor() {
    this.moteur = new Moteur(); // composition
  }

  demarrer() {
    this.moteur.demarrer();
  }
}

const v = new Voiture();
v.demarrer();
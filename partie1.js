class Personne {
  constructor(prenom, nom) {
    this.prenom = prenom;
    this.nom = nom;
  }
  nomComplet() { return `${this.prenom} ${this.nom}`; }
}

const p1 = new Personne("Lina", "Durand");
const p2 = new Personne("Amar", "Kaci");
console.log(p1.nomComplet());
console.log(p2.nomComplet());

class Compteur {
  static nbInstances = 0;     // propriété statique (attachée à la classe)
  #val = 0;                    // champ privé (encapsulation)
  constructor(initial = 0) {
    this.#val = initial;
    Compteur.nbInstances++;
  }
  inc() { this.#val++; }
  get valeur() { return this.#val; }       // getter
  set valeur(v) { if (Number.isInteger(v)) this.#val = v; }
}

const c1 = new Compteur(1);
const c2 = new Compteur();
c1.inc();
console.log(c1.valeur);         // 2
console.log(Compteur.nbInstances); 

class Animal {
  constructor(nom) { this.nom = nom; }
  parler() { return `${this.nom} fait un bruit.`; }
}

class Chien extends Animal {
  parler() { return `${this.nom} aboie.`; } // override
}

class Chat extends Animal {
  parler() { return `${this.nom} miaule.`; }
}

const animaux = [new Chien("Rex"), new Chat("Mina")];
for (const a of animaux) console.log(a.parler());
class Vehicule {
  constructor(marque) { this.marque = marque; }
  info() { return `Véhicule ${this.marque}`; }
}

class Voiture extends Vehicule {
  constructor(marque, portes = 4) {
    super(marque);
    this.portes = portes;
  }
  info() { return `${super.info()} avec ${this.portes} portes`; }
}

console.log(new Voiture("Renault", 5).info());
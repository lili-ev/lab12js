class Article {
  constructor({ titre = "(Sans titre)", prix = 0, stock = 0 } = {}) {
    if (prix < 0 || stock < 0) throw new Error("Valeurs invalides");
    this.titre = titre;
    this.prix = prix;
    this.stock = stock;
  }
  enStock() { return this.stock > 0; }
}

const a = new Article({ titre: "Stylo", prix: 1.2, stock: 10 });
const b = new Article();
console.log(a.enStock(), b.titre);
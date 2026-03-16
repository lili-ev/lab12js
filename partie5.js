class Panier {
  constructor() { this.lignes = []; }
  ajouter(article, quantite = 1) {
    const exist = this.lignes.find(l => l.article === article);
    exist ? (exist.qte += quantite) : this.lignes.push({ article, qte: quantite });
  }
  total() { return this.lignes.reduce((s, l) => s + l.article.prix * l.qte, 0); }
}

const stylo = new Article({ titre: "Stylo", prix: 1.2, stock: 10 });
const panier = new Panier();
panier.ajouter(stylo, 3);
console.log(panier.total());

class Article {
  constructor(nom, prix, stock) {
    if (prix <= 0) throw new Error("Prix invalide");
    if (stock < 0) throw new Error("Stock invalide");

    this.nom = nom;
    this.prix = prix;
    this.stock = stock;
  }

  verifierStock(quantite) {
    return this.stock >= quantite;
  }
}

class LignePanier {
  constructor(article, quantite) {
    if (quantite <= 0) throw new Error("Quantité invalide");

    this.article = article;
    this.quantite = quantite;
  }

  calculerSousTotal() {
    return this.article.prix * this.quantite;
  }
}

class Panier {
  constructor() {
    this.lignes = [];
  }

  ajouterArticle(article, quantite) {
    if (!article.verifierStock(quantite)) {
      console.log("Stock insuffisant pour", article.nom);
      return;
    }

    const ligne = new LignePanier(article, quantite);
    this.lignes.push(ligne);
    console.log(article.nom + " ajouté au panier");
  }

  calculerTotal() {
    let total = 0;

    for (const ligne of this.lignes) {
      total += ligne.calculerSousTotal();
    }

    return total;
  }
}


const article1 = new Article("Clavier", 200, 10);
const article2 = new Article("Souris", 100, 5);

const panier = new Panier();

panier.ajouterArticle(article1, 2);
panier.ajouterArticle(article2, 1);

console.log("Total du panier :", panier.calculerTotal());
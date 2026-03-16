class CompteBancaire {
  #solde = 0;
  constructor(soldeInitial = 0) {
    if (soldeInitial < 0) throw new Error("Solde initial invalide");
    this.#solde = soldeInitial;
  }
  crediter(montant) { if (montant > 0) this.#solde += montant; }
  debiter(montant) {
    if (montant <= 0) return;
    if (montant > this.#solde) throw new Error("Fonds insuffisants");
    this.#solde -= montant;
  }
  get solde() { return this.#solde; }
}

const cb = new CompteBancaire(100);
cb.debiter(30);
console.log(cb.solde); 
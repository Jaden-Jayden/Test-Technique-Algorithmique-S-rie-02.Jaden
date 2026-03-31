function listerLesPrenoms(tabPersonnes) {
	exemplePersonne = tabPersonnes;
	const exemplePersonne = {
		prenom: ["Alice", "Bob"],
		nom: "Martin",
		age: 30,
	};
	console.log(exemplePersonne);
}

// Exemple attendu avec le tableau :
// [{ prenom: "Alice", nom: "Martin", age: 30 }, { prenom: "Bob", nom: "Dupont", age: 25 }]
// → Affiche dans la console : "Alice" puis "Bob"

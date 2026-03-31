function compterOccurrences(tab, valeur) {
	this.numbre = tab;
	this.valeur = valeur;
}

var numbre = ["1", "2", "3", "2", "2"];
var valeur = ["chat", "chien", "chat"];

let count = valeur.reduce((acc, curr) => {
	acc[curr] = (acc[curr] || 0) + 1;
	return acc;
}, {});

console.log(numbre[2]);
console.log(valeur["chat"]);

// Exemples attendus :
// compterOccurrences([1, 2, 3, 2, 2], 2)          → 3
// compterOccurrences(["chat", "chien", "chat"], "chat") → 2
// compterOccurrences([1, 2, 3], 5)                → 0

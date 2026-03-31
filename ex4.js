function fusionnerTableaux(tab1, tab2) {
	var numbre = tab1;
	var valeur = tab2;

    tab1 = ["1", "2,"];
tab2 = ["3", "4"];

numbre = ["a,"];
valeur = ["b", "c"];

tab = [];

console.log(tab1 + tab2);
console.log(numbre + valeur);
console.log(tab + tab1)
}


// Exemples attendus :
 fusionnerTableaux([1, 2], [3, 4])       //→ [1, 2, 3, 4]
// fusionnerTableaux(["a"], ["b", "c"])    → ["a", "b", "c"]
// fusionnerTableaux([], [1, 2])           → [1, 2]

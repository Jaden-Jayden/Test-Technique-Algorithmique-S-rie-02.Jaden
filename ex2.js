const tabN = ["1", "2", "3"];
	const words = ["a", "b", "c"];
	const idk = ["42"];

function inverserTableau(tab) {
	return tab.reverse()
}

// Exemples attendus :
inverserTableau(inverserTableau(tabN))        // → [3, 2, 1]
// inverserTableau(["a", "b", "c"])   → ["c", "b", "a"]
// inverserTableau([42])              → [42]

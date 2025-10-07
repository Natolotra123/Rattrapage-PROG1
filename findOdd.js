function findOdd(number = []) {
    const valeurEgaux = 0;
    const valeurUnique = 0;
    for (let i = 0; i < number.length; i++) {
        if (i == i) {
            valeurEgaux ++
        }
        else(
            valeurUnique ++
        )        
    }

    if (valeurEgaux %2 != 0) {
        return valeurEgaux;
    }
    return valeurUnique;
}
console.log(findOdd);
import { expect } from "chai";
import { it , describe } from "mocha";
import { capitalizeNames } from "./capitalizeNames";

describe("devrait rendre les premiers lettres en capital", function () {
    it("devrait retourner le premier lettre en capitale", function () {
        expect(capitalizeNames(["bob","jo","vin"])).to.deep.equal(["Bob","Jo","Vin"])
    })
    it("si les mots sont tous en majuscule, devrait retourner seulement le premier lettre en majuscule et les autres en minuscule", function() {
        expect(capitalizeNames(["BOB","JO","VIN"])).to.deep.equal(["Bob","Jo","Vin"])
    })
})
describe("erreur du client", function() {
    it("devrait retourner vide si le tableau est vide", function () {
        expect(capitalizeNames([])).to.deep.equal([])
    })
    it("devrait retourner un erreur si ce n'est pas de tupe string", function () {
        expect(capitalizeNames([0,1])).to.be("ce n'est pas de type string")
    })
});
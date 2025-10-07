import { expect } from "chai";
import { it , describe } from "mocha";
import { findOdd  } from "./findOdd";

describe("devrait retourner des valeurs", function () {
    it("si il n'y qu'un seul chiffre, retourne cette chiffre", function () {
        expect(findOdd([2])).to.be(2)
    })
    it("si il n'y beaucoup de chiffre, retourne le chiffre qui le plus petit qui revient impairement", function () {
        expect(findOdd([2,2,1,1,3,3,8])).to.be(8),
        expect(findOdd([2,2,1,1,5,5,5])).to.be(5)
    })
})
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.endAtWar = void 0;
const Agreement_1 = require("@civ-clone/core-agreement/Agreement");
const agreeing_1 = require("@civ-clone/core-agreement/agreeing");
/**
 * Ends every agreement between `attacker` and `attacked`, broken by the attacker. For a rule set where going to war isn't
 *  a `War`, as under Civilization, where ending a peace is enough.
 */
const endAtWar = (game, attacker, attacked) => game
    .extension(Agreement_1.agreements)
    .getByPlayers(attacker, attacked)
    .forEach((agreement) => (0, agreeing_1.endAgreement)(game, agreement, { brokenBy: attacker, reason: 'war' }));
exports.endAtWar = endAtWar;
exports.default = exports.endAtWar;
//# sourceMappingURL=endAtWar.js.map
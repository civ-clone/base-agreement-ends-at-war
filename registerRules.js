"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = void 0;
const Agreement_1 = require("@civ-clone/core-agreement/Agreement");
const agreeing_1 = require("@civ-clone/core-agreement/agreeing");
const Created_1 = require("@civ-clone/core-diplomacy/Rules/Interaction/Created");
const Criterion_1 = require("@civ-clone/core-rule/Criterion");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const War_1 = require("@civ-clone/base-diplomacy-declaration-war/War");
const defaultGame_1 = require("@civ-clone/core-game/defaultGame");
/** Every agreement between two players ends as one declares war on the other, who has broken them. */
const register = (game) => {
    game.rules.register(new Created_1.default('base-agreement-ends-at-war:interaction/created/end-agreements', new Criterion_1.default((interaction) => interaction instanceof War_1.default), new Effect_1.default((war) => {
        // The first is the one who declared it.
        const [attacker, attacked] = war.players();
        game
            .extension(Agreement_1.agreements)
            .getByPlayers(attacker, attacked)
            .forEach((agreement) => (0, agreeing_1.endAgreement)(game, agreement, { brokenBy: attacker, reason: 'war' }));
    })));
};
exports.register = register;
// The plugin loader imports each package for this side effect.
(0, exports.register)(defaultGame_1.defaultGame);
exports.default = exports.register;
//# sourceMappingURL=registerRules.js.map
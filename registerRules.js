"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = void 0;
const AgreementEnds_1 = require("@civ-clone/core-agreement/Rules/AgreementEnds");
const DeclaredWar_1 = require("@civ-clone/base-diplomacy/Rules/DeclaredWar");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const Low_1 = require("@civ-clone/core-rule/Priorities/Low");
const War_1 = require("@civ-clone/base-diplomacy-declaration-war/War");
const defaultGame_1 = require("@civ-clone/core-game/defaultGame");
const endAtWar_1 = require("./endAtWar");
/** Every agreement between two players ends as one declares war on the other, who has broken them. */
const register = (game) => {
    const warBetween = (player, other) => game.interactions
        .getByPlayers(player, other)
        .find((interaction) => interaction instanceof War_1.default && interaction.active());
    game.rules.register(
    // Last, as a rule set may make something else of it: Civilization II's war on an ally only ends the alliance.
    new DeclaredWar_1.default('base-agreement-ends-at-war:declared-war/end-agreements', new Low_1.default(), 
    // Not a criterion, as those of every rule are asked before any rule has its effect.
    new Effect_1.default((by, against) => {
        if (warBetween(by, against) !== undefined) {
            (0, endAtWar_1.default)(game, by, against);
        }
    })), 
    // For a war nobody declared, such as one an incident leads to.
    new AgreementEnds_1.default('base-agreement-ends-at-war:agreement/ends/at-war', new Effect_1.default((agreement) => {
        const war = warBetween(...agreement.players());
        // The first is the one who started it.
        return war === undefined
            ? null
            : { brokenBy: war.players()[0], reason: 'war' };
    })));
};
exports.register = register;
// The plugin loader imports each package for this side effect.
(0, exports.register)(defaultGame_1.defaultGame);
exports.default = exports.register;
//# sourceMappingURL=registerRules.js.map
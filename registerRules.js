"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = void 0;
const AgreementEnds_1 = require("@civ-clone/core-agreement/Rules/AgreementEnds");
const DeclaredWar_1 = require("@civ-clone/base-diplomacy/Rules/DeclaredWar");
const DealValid_1 = require("@civ-clone/core-deal/Rules/DealValid");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const Low_1 = require("@civ-clone/core-rule/Priorities/Low");
const Peace_1 = require("@civ-clone/base-diplomacy-declaration-peace/Peace");
const treatyLevel_1 = require("@civ-clone/base-diplomacy/lib/treatyLevel");
const War_1 = require("@civ-clone/base-diplomacy-declaration-war/War");
const defaultGame_1 = require("@civ-clone/core-game/defaultGame");
const endAtWar_1 = require("./endAtWar");
/**
 * Agreements in `game` end with peace: every one between two players ends as one declares war on the other, and it is the
 *  one who declared it who has broken them. Two at war make none, unless the same deal ends the war.
 */
const register = (game) => {
    // A treaty may leave an earlier `War` in force (`makePeace`), so one of those alone doesn't say they are at war.
    const atWar = (player, other) => (0, treatyLevel_1.treatyLevel)({ interactionRegistry: game.interactions }, player, other) ===
        treatyLevel_1.TreatyLevel.War, 
    // Who declared the war they are in, or `null` where a peace came after the last one: it was broken since, and
    //  nothing here says who by.
    startedBy = (player, other) => {
        const last = game.interactions
            .getByPlayers(player, other)
            .filter((interaction) => interaction instanceof War_1.default || interaction instanceof Peace_1.default)
            .pop();
        return last instanceof War_1.default ? last.players()[0] : null;
    };
    game.rules.register(
    // Last, as a rule set may make something else of it: Civilization II's war on an ally only ends the alliance.
    new DeclaredWar_1.default('base-agreement-ends-at-war:declared-war/end-agreements', new Low_1.default(), 
    // Not a criterion, as those of every rule are asked before any rule has its effect.
    new Effect_1.default((by, against) => {
        if (atWar(by, against)) {
            (0, endAtWar_1.default)(game, by, against);
        }
    })), 
    // For a war nobody declared, such as one an incident leads to.
    new AgreementEnds_1.default('base-agreement-ends-at-war:agreement/ends/at-war', new Effect_1.default((agreement) => atWar(...agreement.players())
        ? { brokenBy: startedBy(...agreement.players()), reason: 'war' }
        : null)), 
    // One made during a war would end before anything was given.
    new DealValid_1.default('base-agreement-ends-at-war:deal/valid/at-peace', new Effect_1.default((deal) => !deal.terms().some((term) => term.runs()) ||
        deal.terms().some((term) => term.isTreaty()) ||
        !atWar(...deal.players()))));
};
exports.register = register;
// The plugin loader imports each package for this side effect.
(0, exports.register)(defaultGame_1.defaultGame);
exports.default = exports.register;
//# sourceMappingURL=registerRules.js.map
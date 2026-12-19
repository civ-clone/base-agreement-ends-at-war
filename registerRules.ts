import Agreement from '@civ-clone/core-agreement/Agreement';
import { AgreementEnding } from '@civ-clone/core-agreement/agreeing';
import AgreementEnds from '@civ-clone/core-agreement/Rules/AgreementEnds';
import DeclaredWar from '@civ-clone/base-diplomacy/Rules/DeclaredWar';
import Deal from '@civ-clone/core-deal/Deal';
import DealValid from '@civ-clone/core-deal/Rules/DealValid';
import Effect from '@civ-clone/core-rule/Effect';
import Game from '@civ-clone/core-game/Game';
import Low from '@civ-clone/core-rule/Priorities/Low';
import Peace from '@civ-clone/base-diplomacy-declaration-peace/Peace';
import Player from '@civ-clone/core-player/Player';
import {
  TreatyLevel,
  treatyLevel,
} from '@civ-clone/base-diplomacy/lib/treatyLevel';
import War from '@civ-clone/base-diplomacy-declaration-war/War';
import { defaultGame } from '@civ-clone/core-game/defaultGame';
import endAtWar from './endAtWar';

/**
 * Agreements in `game` end with peace: every one between two players ends as one declares war on the other, and it is the
 *  one who declared it who has broken them. Two at war make none, unless the same deal ends the war.
 */
export const register = (game: Game): void => {
  // A treaty may leave an earlier `War` in force (`makePeace`), so one of those alone doesn't say they are at war.
  const atWar = (player: Player, other: Player): boolean =>
      treatyLevel({ interactionRegistry: game.interactions }, player, other) ===
      TreatyLevel.War,
    // Who declared the war they are in, or `null` where a peace came after the last one: it was broken since, and
    //  nothing here says who by.
    startedBy = (player: Player, other: Player): Player | null => {
      const last = game.interactions
        .getByPlayers(player, other)
        .filter(
          (interaction) =>
            interaction instanceof War || interaction instanceof Peace
        )
        .pop();

      return last instanceof War ? last.players()[0] : null;
    };

  game.rules.register(
    // Last, as a rule set may make something else of it: Civilization II's war on an ally only ends the alliance.
    new DeclaredWar(
      'base-agreement-ends-at-war:declared-war/end-agreements',
      new Low(),
      // Not a criterion, as those of every rule are asked before any rule has its effect.
      new Effect((by: Player, against: Player): void => {
        if (atWar(by, against)) {
          endAtWar(game, by, against);
        }
      })
    ),
    // For a war nobody declared, such as one an incident leads to.
    new AgreementEnds(
      'base-agreement-ends-at-war:agreement/ends/at-war',
      new Effect((agreement: Agreement): AgreementEnding | null =>
        atWar(...agreement.players())
          ? { brokenBy: startedBy(...agreement.players()), reason: 'war' }
          : null
      )
    ),
    // One made during a war would end before anything was given.
    new DealValid(
      'base-agreement-ends-at-war:deal/valid/at-peace',
      new Effect(
        (deal: Deal): boolean =>
          !deal.terms().some((term) => term.runs()) ||
          deal.terms().some((term) => term.isTreaty()) ||
          !atWar(...deal.players())
      )
    )
  );
};

// The plugin loader imports each package for this side effect.
register(defaultGame);

export default register;

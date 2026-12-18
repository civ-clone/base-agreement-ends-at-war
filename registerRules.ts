import Agreement from '@civ-clone/core-agreement/Agreement';
import { AgreementEnding } from '@civ-clone/core-agreement/agreeing';
import AgreementEnds from '@civ-clone/core-agreement/Rules/AgreementEnds';
import DeclaredWar from '@civ-clone/base-diplomacy/Rules/DeclaredWar';
import Effect from '@civ-clone/core-rule/Effect';
import Game from '@civ-clone/core-game/Game';
import Low from '@civ-clone/core-rule/Priorities/Low';
import Player from '@civ-clone/core-player/Player';
import War from '@civ-clone/base-diplomacy-declaration-war/War';
import { defaultGame } from '@civ-clone/core-game/defaultGame';
import endAtWar from './endAtWar';

/** Every agreement between two players ends as one declares war on the other, who has broken them. */
export const register = (game: Game): void => {
  const warBetween = (player: Player, other: Player): War | undefined =>
    game.interactions
      .getByPlayers(player, other)
      .find(
        (interaction): interaction is War =>
          interaction instanceof War && interaction.active()
      );

  game.rules.register(
    // Last, as a rule set may make something else of it: Civilization II's war on an ally only ends the alliance.
    new DeclaredWar(
      'base-agreement-ends-at-war:declared-war/end-agreements',
      new Low(),
      // Not a criterion, as those of every rule are asked before any rule has its effect.
      new Effect((by: Player, against: Player): void => {
        if (warBetween(by, against) !== undefined) {
          endAtWar(game, by, against);
        }
      })
    ),
    // For a war nobody declared, such as one an incident leads to.
    new AgreementEnds(
      'base-agreement-ends-at-war:agreement/ends/at-war',
      new Effect((agreement: Agreement): AgreementEnding | null => {
        const war = warBetween(...agreement.players());

        // The first is the one who started it.
        return war === undefined
          ? null
          : { brokenBy: war.players()[0], reason: 'war' };
      })
    )
  );
};

// The plugin loader imports each package for this side effect.
register(defaultGame);

export default register;

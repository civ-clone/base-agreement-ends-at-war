import { agreements } from '@civ-clone/core-agreement/Agreement';
import { endAgreement } from '@civ-clone/core-agreement/agreeing';
import Created from '@civ-clone/core-diplomacy/Rules/Interaction/Created';
import Criterion from '@civ-clone/core-rule/Criterion';
import Effect from '@civ-clone/core-rule/Effect';
import Game from '@civ-clone/core-game/Game';
import Interaction from '@civ-clone/core-diplomacy/Interaction';
import War from '@civ-clone/base-diplomacy-declaration-war/War';
import { defaultGame } from '@civ-clone/core-game/defaultGame';

/** Every agreement between two players ends as one declares war on the other, who has broken them. */
export const register = (game: Game): void => {
  game.rules.register(
    new Created(
      'base-agreement-ends-at-war:interaction/created/end-agreements',
      new Criterion(
        (interaction: Interaction): boolean => interaction instanceof War
      ),
      new Effect((war: Interaction): void => {
        // The first is the one who declared it.
        const [attacker, attacked] = war.players();

        game
          .extension(agreements)
          .getByPlayers(attacker, attacked)
          .forEach((agreement) =>
            endAgreement(game, agreement, { brokenBy: attacker, reason: 'war' })
          );
      })
    )
  );
};

// The plugin loader imports each package for this side effect.
register(defaultGame);

export default register;

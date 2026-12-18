import { Agreement, agreements } from '@civ-clone/core-agreement/Agreement';
import Game from '@civ-clone/core-game/Game';
import Never from '@civ-clone/core-diplomacy/Expiries/Never';
import Player from '@civ-clone/core-player/Player';
import Term from '@civ-clone/core-deal/Term';
import War from '@civ-clone/base-diplomacy-declaration-war/War';
import { brokenAgreements } from '@civ-clone/core-agreement/BrokenAgreement';
import { expect } from 'chai';
import DeclaredWar from '@civ-clone/base-diplomacy/Rules/DeclaredWar';
import Effect from '@civ-clone/core-rule/Effect';
import { declareWar } from '@civ-clone/base-diplomacy/lib/declareWar';
import { runAgreements } from '@civ-clone/core-agreement/agreeing';
import register from '../registerRules';

class FavourTerm extends Term {
  runs(): boolean {
    return true;
  }
}

const setUp = () => {
  const game = new Game();

  register(game);

  return {
    broken: game.extension(brokenAgreements),
    agreed: (from: Player, to: Player): Agreement => {
      const agreement = new Agreement(
        from,
        to,
        [new FavourTerm(from, to)],
        30,
        1
      );

      game.extension(agreements).register(agreement);

      return agreement;
    },
    declare: (by: Player, against: Player): void =>
      declareWar(
        {
          interactionRegistry: game.interactions,
          ruleRegistry: game.rules,
        } as any,
        by,
        against
      ),
    game,
    inForce: () => game.extension(agreements).entries(),
    players: [1, 2, 3].map(() => new Player(game.rules)),
  };
};

describe('war', (): void => {
  it('ends every agreement between the two, broken by whoever declared it, and no others', (): void => {
    const {
      agreed,
      broken,
      declare,
      inForce,
      players: [a, b, c],
    } = setUp();

    agreed(a, b);
    agreed(b, a);

    const kept = agreed(a, c);

    declare(b, a);

    expect(inForce()).eql([kept]);
    expect(broken.brokenBy(b, a).length).equal(2);
    expect(broken.brokenBy(a)).eql([]);
    expect(broken.entries()[0].reason()).equal('war');
  });

  it('leaves them when a rule set makes something else of it, as with Civilization II’s allies', (): void => {
    const {
        agreed,
        broken,
        declare,
        game,
        inForce,
        players: [a, b],
      } = setUp(),
      kept = agreed(a, b);

    game.rules.register(
      new DeclaredWar(
        new Effect((by: Player): void =>
          game.interactions
            .entries()
            .filter((one): one is War => one instanceof War)
            .forEach((war) => war.expire(by))
        )
      )
    );
    declare(b, a);

    expect(inForce()).eql([kept]);
    expect(broken.entries()).eql([]);
  });

  it('ends them at the next giver’s turn where it began some other way, and not for a war that is over', (): void => {
    const {
      agreed,
      broken,
      game,
      inForce,
      players: [a, b, c],
    } = setUp();

    agreed(a, b);

    const kept = agreed(a, c),
      over = new War(c, a, new Never(), game.rules);

    game.interactions.register(new War(b, a, new Never(), game.rules), over);
    over.expire(c);
    runAgreements(game, a);

    expect(inForce()).eql([kept]);
    expect(broken.brokenBy(b, a).length).equal(1);
  });
});

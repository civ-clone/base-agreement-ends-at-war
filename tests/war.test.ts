import { Agreement, agreements } from '@civ-clone/core-agreement/Agreement';
import Game from '@civ-clone/core-game/Game';
import Never from '@civ-clone/core-diplomacy/Expiries/Never';
import Player from '@civ-clone/core-player/Player';
import Term from '@civ-clone/core-deal/Term';
import War from '@civ-clone/base-diplomacy-declaration-war/War';
import { brokenAgreements } from '@civ-clone/core-agreement/BrokenAgreement';
import { expect } from 'chai';
import register from '../registerRules';

class FavourTerm extends Term {
  runs(): boolean {
    return true;
  }
}

describe('war', (): void => {
  it('ends every agreement between the two, broken by whoever declared it, and no others', (): void => {
    const game = new Game(),
      [a, b, c] = [1, 2, 3].map(() => new Player(game.rules)),
      agreed = (from: Player, to: Player) => {
        const agreement = new Agreement(
          from,
          to,
          [new FavourTerm(from, to)],
          30,
          1
        );

        game.extension(agreements).register(agreement);

        return agreement;
      };

    register(game);

    agreed(a, b);
    agreed(b, a);

    const kept = agreed(a, c),
      broken = game.extension(brokenAgreements);

    new War(b, a, new Never(), game.rules);

    expect(game.extension(agreements).entries()).eql([kept]);
    expect(broken.brokenBy(b, a).length).equal(2);
    expect(broken.brokenBy(a)).eql([]);
    expect(broken.entries()[0].reason()).equal('war');
  });
});

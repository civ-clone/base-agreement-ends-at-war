import Game from '@civ-clone/core-game/Game';
import Player from '@civ-clone/core-player/Player';
import { agreements } from '@civ-clone/core-agreement/Agreement';
import { endAgreement } from '@civ-clone/core-agreement/agreeing';

/**
 * Ends every agreement between `attacker` and `attacked`, broken by the attacker. For a rule set where going to war isn't
 *  a `War`, as under Civilization, where ending a peace is enough.
 */
export const endAtWar = (
  game: Game,
  attacker: Player,
  attacked: Player
): void =>
  game
    .extension(agreements)
    .getByPlayers(attacker, attacked)
    .forEach((agreement) =>
      endAgreement(game, agreement, { brokenBy: attacker, reason: 'war' })
    );

export default endAtWar;

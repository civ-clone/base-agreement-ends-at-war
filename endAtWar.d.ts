import Game from '@civ-clone/core-game/Game';
import Player from '@civ-clone/core-player/Player';
/**
 * Ends every agreement between `attacker` and `attacked`, broken by the attacker. For a rule set where going to war isn't
 *  a `War`, as under Civilization, where ending a peace is enough.
 */
export declare const endAtWar: (
  game: Game,
  attacker: Player,
  attacked: Player
) => void;
export default endAtWar;

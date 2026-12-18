import Game from '@civ-clone/core-game/Game';
/**
 * Agreements in `game` end with peace: every one between two players ends as one declares war on the other, and it is the
 *  one who declared it who has broken them. Two at war make none, unless the same deal ends the war.
 */
export declare const register: (game: Game) => void;
export default register;

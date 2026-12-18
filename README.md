# base-agreement-ends-at-war

When one player declares war on another, every agreement
([core-agreement](https://github.com/civ-clone/core-agreement)) between the two ends, broken by the one who declared it.
Its reason is `war`.

- **As war is declared** (`base-diplomacy`'s `DeclaredWar`), once the rule set's own rules for it have run, and only if the
  two are then at war: under Civilization II, war on an ally only ends the alliance.
- **As a giver's turn starts,** for a war that began any other way.

Where going to war isn't a `War` at all, the rule set ends them with `endAtWar(game, attacker, attacked)`. Under
Civilization, breaking a peace is what starts one.

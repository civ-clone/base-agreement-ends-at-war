# base-agreement-ends-at-war

When one player declares war on another, every agreement
([core-agreement](https://github.com/civ-clone/core-agreement)) between the two ends, broken by the one who declared it.
Its reason is `war`.

- **As war is declared** (`base-diplomacy`'s `DeclaredWar`), once the rule set's own rules for it have run, and only if the
  two are then at war: under Civilization II, war on an ally only ends the alliance.
- **As a giver's turn starts,** for a war that began any other way.

Two players with a `War` between them can't make an agreement, unless the same deal makes peace between them, or another
treaty that ends the war.

## Rule sets where being at war isn't always a `War`

Under Civilization, any two players who have met and have no treaty are at war, and breaking a peace is what starts one
again. Neither adds a `War`, so this package can't see them. Such a rule set:

- ends the agreements itself, with `endAtWar(game, attacker, attacked)`, as a peace is broken;
- needs a `DealValid` rule of its own, for a deal with running terms between two players it has at war.

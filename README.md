# Amer Karim — Three Forces in Equilibrium and Lami's Theorem (اتزان ثلاث قوى وقاعدة لامي)

An Arabic statics page for the Thanawiya Amma mechanics course: three forces meeting at a point, a weight hanging from two strings, and a ladder resting on a rough floor against a smooth wall.

Live page: https://amerkarim09.github.io/Amer-Karim-Three-Force-Equilibrium/

## What it does

**Card 1 — the third force.** Give the magnitudes of two forces and the angle between them. The third force that balances them is the equilibrant,

    F₃ = √(F₁² + F₂² + 2 F₁ F₂ cos θ)

and its direction is the opposite of the resultant. The page reports the magnitude, the direction measured from the first force, and a table of each force with the angle between the other two and the Lami ratio

    F₁ / sin α₁ = F₂ / sin α₂ = F₃ / sin α₃

so the student can see that the three ratios really do agree.

**Card 2 — a weight on two strings.** With the weight and the two angles each string makes with the horizontal, the tensions are

    T₁ = W cos β / sin(α + β)        T₂ = W cos α / sin(α + β)

This is the hanging-sign question the exam sets, and it handles the asymmetric case where the two strings carry different tensions.

**Card 3 — a ladder on a wall.** With the ladder's weight, length and angle to the ground, and the coefficient of friction at the floor, the wall is smooth so the wall's reaction is horizontal. Taking moments about the foot of the ladder,

    R_wall = W / (2 tan θ)        N = W        friction needed = R_wall

and the ladder does not slip while `μ ≥ 1 / (2 tan θ)`, which is the same as saying it holds above a minimum angle `atan(1 / 2μ)`. The page reports the reactions, the friction needed, the resultant at the foot and whether this ladder slips at the angle you gave.

## Refusals (all in Arabic)

- A force magnitude, a weight, a ladder weight or a ladder length of zero or less.
- An angle between two forces outside the open range 0 to 180 degrees, or a string angle or ladder angle outside the open range 0 to 90 degrees.
- A negative coefficient of friction.

## Limits

- Card 1 assumes the three forces are coplanar and meet at one point, and it uses the angle between the first two forces. It does not solve a general polygon of forces.
- Card 2 assumes light inextensible strings, a body in equilibrium and no friction at the knot.
- Card 3 assumes a uniform ladder, a smooth wall, a rough horizontal floor and no deformation. It gives the threshold for slipping; it does not model the ladder once it starts to slide.
- The length of the ladder cancels out of the equilibrium, so the page uses it only as an input check.
- Nothing here covers toppling of the ladder sideways or a wall with friction.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions, and the page loads the same `lib.js` the tests load.

## Licence

MIT.

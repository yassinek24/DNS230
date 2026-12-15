# Module 2 — ESP32 et communication entre objets

---

## 1. Ce que j'ai trouvé le plus intéressant : la chaîne entre le code et l'objet

Au Module 1, le Circuit Playground fonctionnait seul : un capteur, une réaction. Avec l'ESP32, on a fait **communiquer plusieurs cartes** entre elles par la communication série et on a piloté des actionneurs comme des servomoteurs et un actionneur pneumatique.

Je ne sais pas coder, mais j'ai compris la **logique de la chaîne** : on part d'un code (souvent généré ou adapté avec l'aide d'un outil d'IA), on l'ouvre dans l'IDE Arduino, puis on le téléverse sur la bonne carte. Selon le rôle de chaque carte, ce sera le CPX, l'ESP32 DevKitC ou celle qui commande les servomoteurs. Une action à un endroit produit une conséquence ailleurs.

Exemple vu en classe : le CPX lit deux de ses capteurs, ramène leurs valeurs entre 0 et 1, puis les envoie à l'ESP32 par le port série.

```cpp
void sendSensor(float value, float minimum, float maximum, bool &firstSensor) {
  if (!firstSensor) {
    Serial1.print(",");
  }
  float normalizedValue = constrain((value - minimum) / (maximum - minimum), 0.0, 1.0);
  Serial1.print(normalizedValue, 3);
  firstSensor = false;
}
```

En tant que designer UX, ça ressemble à concevoir un parcours : on ne conçoit plus un seul objet, mais **une relation entre des objets**. Ce module m'a donné envie d'aller plus loin dans ce domaine.

---

## 2. Ce que j'ai trouvé le plus difficile : suivre le module lui-même

Pour être honnête, ce module a été le plus difficile du cours pour moi. J'ai manqué quelques cours et, même quand j'étais présent, je me sentais souvent perdu. Je comprenais la logique générale du code, mais pas assez pour l'écrire moi-même ou pour savoir quoi corriger quand quelque chose ne fonctionnait pas. Résultat : j'ai conservé très peu de choses de mes exercices de ce module.

Il y avait aussi quelque chose de plus frustrant. Même quand j'arrivais à faire fonctionner quelque chose, je ne comprenais pas vraiment *comment* j'y étais arrivé. Et quand ça ne fonctionnait pas, je ne savais pas comment trouver ni enlever le bug. À chaque fois, ça me décourageait et me donnait moins envie d'essayer. Je finissais souvent par aller voir les autres équipes travailler plutôt que de tester moi-même.

**Comment j'ai essayé de m'en sortir :** je me suis appuyé sur la logique plutôt que sur la syntaxe. Je comprenais ce que le code devait faire, je demandais de l'aide à un outil d'IA pour l'écrire, puis je le téléversais sur la carte pour tester.

Avec le recul, regarder les autres a aussi été ma façon d'apprendre. J'aime observer ce que les gens font, discuter avec eux et leur poser des questions. C'est un réflexe qui me sert aussi en UX. Par contre, j'avoue que je n'ai pas posé assez de questions aux profs, surtout parce que je ne savais même pas *quoi* demander pour comprendre.

**Ce que j'en retiens / les questions qui restent :**
- Le sujet m'intéresse vraiment : faire réagir des objets physiques à leur environnement rejoint ce que je veux faire en UX.
- Pour progresser, j'ai besoin d'un accompagnement plus guidé, étape par étape : comprendre chaque ligne, tester chaque composant séparément avant de tout assembler.
- J'aimerais apprendre à lire et corriger le code moi-même, au lieu de seulement le générer, pour pouvoir déboguer seul.
- Question qui reste : comment formuler une bonne question quand on ne comprend pas encore le problème ? La prochaine fois, je vais au moins décrire ce que j'ai essayé, ce que j'attendais et ce qui s'est passé à la place.

# Cours 2 — *Security Check* : une boîte antivol

![Security Check](medias/security-check.jpg)

🎥 Démo : [`medias/security-check-demo.mp4`](medias/security-check-demo.mp4)

## L'exercice

Pour le cours 2 (design spéculatif, variables, if-else et boucles dans MakeCode), j'ai transformé le Circuit Playground Express en petit système d'alarme : *Security Check*. Le CPX est intégré dans une boîte de carton illustrée, comme un objet de sécurité qu'on poserait à l'entrée d'un lieu.

## Fonctionnement

| Action | Réaction |
|---|---|
| Démarrage | Les DEL s'allument en vert et un son « jump up » confirme que le système est prêt |
| Interrupteur à droite | L'alarme est **armée** |
| Bruit fort (on cogne sur la boîte ou à côté) | Sirène de police + gyrophare rouge/bleu, tant que la mélodie joue |
| Interrupteur à gauche | **Désarme** : coupe le son et éteint les DEL |
| Bouton A | Teste la sirène seule |
| Bouton B | Teste le gyrophare seul (8 clignotements) |

## Le code

- [`security-check.ts`](security-check.ts) : le code en JavaScript (MakeCode)
- [`security-check.blocks`](security-check.blocks) : la version en blocs
- [`circuitplayground-Police-6.uf2`](circuitplayground-Police-6.uf2) : le fichier à glisser sur le CPX (on peut aussi l'importer dans [makecode.adafruit.com](https://makecode.adafruit.com) pour retrouver les blocs)

```ts
input.onLoudSound(function () {
    if (input.switchRight()) {          // l'alarme n'agit que si elle est armée
        MusiqueEnCours = true
        control.runInParallel(function () {
            Musique()                   // la sirène joue en parallèle…
            MusiqueEnCours = false
        })
        while (MusiqueEnCours) {
            Animation()                 // …pendant que le gyrophare clignote
        }
        light.clear()
    }
})
```

## Mon processus

C'est l'exercice où je me suis le plus impliqué. J'ai monté le code moi-même et j'ai demandé de l'aide à Claude (IA) pour les parties plus compliquées. Mais sa façon de structurer le code ne me convenait pas : c'était trop compliqué pour ce que je voulais faire. J'ai donc fini par le faire **à ma façon, plus simplement**.

Je me suis cassé la tête sur des détails qui semblaient simples, surtout pour faire **arrêter** la sirène et le gyrophare en même temps. Les lumières et le son ne se coordonnaient pas. C'est ce qui m'a mené à la variable `MusiqueEnCours` décrite plus bas.

## Ce que j'en retiens

- La **variable `MusiqueEnCours`** sert d'interrupteur logique : elle permet d'arrêter la sirène et le gyrophare en même temps, même quand ils tournent dans deux tâches différentes.
- `control.runInParallel` m'a permis de faire jouer le son et l'animation **en même temps**, au lieu d'attendre que la mélodie finisse avant de faire clignoter les DEL.
- L'interrupteur physique du CPX donne un vrai état « armé / désarmé », ce qui rend l'objet plus crédible qu'un simple bouton.
- Le microphone est sensible : un bruit ambiant fort peut déclencher l'alarme. C'est un enjeu de calibration que je retrouve dans le projet final.

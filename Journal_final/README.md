# Journal final — Projet *L'Écho du sol*

Projet d'équipe avec Manuel Clément-Robillard et Marc-Anthony Gomez Contreras.

![Logo L'Écho du sol](medias/logo.png)

## Le projet en bref

*L'Écho du sol* rend visible l'état d'une plante. Un capteur d'humidité capacitif (v1.2) planté dans la terre est lu par l'ESP32, qui commande un lotus lumineux (Circuit Playground Express, DEL NeoPixel). L'idée : traduire un signal invisible, sous la surface du sol, en un langage lumineux simple, sans écran ni notification stressante.

| Humidité du sol | Lumière |
|---|---|
| Trop humide | 🔵 Bleu (pulsation lente) |
| Idéale | 🟢 Vert (pulsation douce) |
| Sèche | 🟠 Orange → 🔴 Rouge (pulsation vive) |
| Juste après l'arrosage | 🌊 Vague bleu/cyan qui monte, puis éclosion verte : un « merci » de la plante |

L'électronique et le filage sont cachés dans une base en forme de nénuphar, modélisée et imprimée en 3D.

## Ma contribution

Le concept de départ venait surtout de Marc-Anthony. Le code, l'électronique et les maquettes 3D ont été réalisés surtout par Manuel et Marc-Anthony. De mon côté, je me suis occupé de :

- **l'idéation** : discuter le concept avec l'équipe et le pousser pour en faire un objet tangible ;
- **le branding** : logo et identité visuelle de *L'Écho du sol* ;
- **les présentations** : mise en page et direction visuelle de la présentation d'étape et des supports ;
- **le côté web** : la page de démonstration présentée au vernissage et la maquette de l'app ;
- **le peaufinement** : suivre tout le processus avec l'équipe et soigner le rendu final.

C'est ce que j'ai indiqué sur le cartel : *idéation et peaufinement*.

---

## Entrée 1 — De l'idée du store au lotus

*Date : fin octobre à fin novembre 2026*

Notre première piste était un **store à lamelles réfléchissantes automatisé**. Nous l'avons abandonnée pour une idée plus simple et plus sensible : un objet qui « écoute » la terre d'une plante.

![Première idée abandonnée : le store réfléchissant](medias/idee-store-abandonnee.jpg)

Le concept du lotus vient surtout de Marc-Anthony. Mon rôle à cette étape a été d'en discuter avec lui et de pousser l'idée pour qu'elle devienne un objet concret. Il fallait déterminer ce qu'on voit, ce qu'on touche et où va la technologie. Les croquis montrent cette évolution : une tige avec le capteur, une tête de lotus qui cache le Circuit Playground (diffuseur « mode frost »), et l'idée d'un « micro-habitat » en forme de goutte d'eau.

![Croquis de l'objet](medias/croquis-objet.jpg)

![Croquis du micro-habitat](medias/croquis-micro-habitat.jpg)

**Ce que j'en retiens :** l'équipe enseignante nous avait conseillé de privilégier une interaction simple et bien développée plutôt qu'un système complexe. Nous avons donc recentré le projet sur une architecture claire : un lotus qui s'exprime en lumière et une base qui cache l'électronique. Le micro-habitat est passé en option secondaire.

---

## Entrée 2 — Diagramme et présentation d'étape

*Date : 26 novembre 2026*

Pour la présentation d'étape, nous avons formalisé la logique du système dans un flowchart : mesure de l'humidité, comparaison aux seuils calibrés, choix de la couleur, puis attente avant la prochaine mesure.

![Diagramme de fonctionnement](medias/diagramme.jpg)

À ce moment-là, Manuel et Marc-Anthony avaient avancé la modélisation et les premières impressions 3D du lotus et de la base nénuphar :

![Modélisation 3D](medias/modelisation-3d.jpg)

| | |
|---|---|
| ![Impression 3D 1](medias/impression-3d-1.jpg) | ![Impression 3D 2](medias/impression-3d-2.jpg) |

J'ai monté et mis en forme la présentation : la direction visuelle, la hiérarchie de l'information et le choix des images. Les défis identifiés par l'équipe à cette étape étaient la calibration du capteur capacitif, la gestion du code et le câblage entre le nénuphar et le lotus.

<!-- À COMPLÉTER (1-2 phrases) : un commentaire reçu des profs à cette présentation, ou ce que tu as appris en voyant les gars régler ces défis. -->

---

## Entrée 3 — Donner une identité à l'objet : branding et page du vernissage

*Date : début décembre 2026*

Pour moi, un objet comme celui-là doit donner envie d'en prendre soin. J'ai donc créé le **logo** : un lotus en dégradé de verts, avec « SOL » mis en valeur dans la typographie.

Pour l'exposition, j'ai conçu une **page web de démonstration** qui tourne en boucle pendant le vernissage. Elle explique le concept étape par étape (installer, calibrer, « il a soif », arroser, comprendre, les couleurs) et propose une maquette d'**application mobile** qui accompagne l'objet. Le slogan : *« Ton sol parle en lumière. L'app te traduit le reste. »*

![Page de démonstration du vernissage](medias/page-vernissage.jpg)

🔗 [Maquette de l'app mobile (Figma)](https://www.figma.com/design/kyMU26NK7rD7ndccNre9Ca/L-%C3%89cho-du-sol-%E2%80%94-App-mobile--DSN230-?node-id=0-1)
🔗 [Tableau de prototypage (FigJam)](https://www.figma.com/board/ocn2R4i5g4c3zIgUo1PhIt/DSN230---Projet-Final---Prototype?node-id=0-1)

**Ce que j'en retiens :** l'objet reste volontairement sans écran, et l'app ne sert qu'à traduire ce que le lotus dit déjà. Je cherche cet équilibre en design : rendre la technologie présente et utile, mais discrète.

---

## Entrée 4 — L'exposition du 10 décembre

*Date : 10 décembre 2026*

| | |
|---|---|
| ![Le lotus allumé pendant l'exposition](expo-lotus.jpg) | ![Démonstration : page web et lotus en fonctionnement](expo-demo.gif) |

*À gauche : le lotus dans sa base nénuphar, à côté du pot avec le capteur, du cartel et de la page de démonstration. À droite : la page web et le lotus en fonctionnement pendant l'expo.* 🎥 [Vidéo de la démo (MP4)](expo-demo.mp4)

Le matin, nous avons installé le lotus dans le bunker. L'après-midi, nous l'avons présenté au jury invité, Stéphanie Castonguay et Thierry Dumont, puis au public pendant le vernissage. Notre page de démonstration tournait en boucle à côté de l'objet.

Stéphanie Castonguay a apprécié le concept et nous a fait des compliments. Le projet lui a rappelé d'autres dispositifs qu'on plante dans la terre et qui transforment les données captées dans une plante, comme l'humidité, en **musique**. Ces projets-là sont plus artistiques que pratiques.

**Ce que j'en retiens :** cette comparaison m'a fait voir notre projet autrement. On utilise la même idée de départ, capter ce que vit une plante, mais on peut la traduire de façon artistique (le son) ou de façon utile au quotidien (notre lumière qui dit quand arroser). *L'Écho du sol* se situe du côté pratique, mais il garde une part sensible et poétique avec la vague de « merci » après l'arrosage. Ça me donne envie d'explorer cet entre-deux dans mes prochains projets.

---
title: "Utilisation de l’application LEGO® Powered Up 3/4 (programmation V2)"
permalink: "/articles/utilisation-de-l-application-lego-powered-up-3-4-programmation-v2/"
section: "/themes/mindstorms/"
published_at: "2024-02-26T12:49:42Z"
authors: [ "rémi bourré" ]
description: "Ce troisième article fait suite à un premier article de
  présentation de l’écosystème PowerUp et à un deuxième article qui détaille les
  fonctionnalités de la programmation via l’application avec les anciens blocs.
  Cet article détaille les fonctionnalités de la programmation via
  l’application. Pour l’installation de l’application, veuillez consulter le
  premier article. Un quatrième donne l’équivalence entre les bloc actuels et
  les anciens blocs."
source_id: 3270
source_url: "https://www.freelug.org/spip.php?article3270"
---

Ce troisième article fait suite à un premier article de [présentation de l’écosystème PowerUp](/articles/utilisation-de-l-application-lego-powered-up-1-4-presentation/) et à un deuxième article qui détaille [les fonctionnalités de la programmation via l’application avec les anciens blocs](/articles/utilisation-de-l-application-lego-powered-up-2-4-programmation-v1/).

Cet article détaille les fonctionnalités de la programmation via l’application. Pour l’installation de l’application, veuillez consulter le premier article.

Un quatrième donne l’[équivalence entre les bloc actuels et les anciens blocs](/articles/utilisation-de-l-application-lego-powered-up-4-4-equivalence-ancien-nouveau-blocs/).

## Modification du projet

[![](/media/archive/2024/2d1f1cd3a884d3dc930f2a8e.webp)](/media/archive/2024/original-30975506076db70ca0f233b1.webp)

## Présentation de la page

[![](/media/archive/2024/ac76f4fdc8b191edf4dbdf6f.webp)](/media/archive/2024/original-2b298981b668bb7c26a766f3.webp)

Sur le haut de l’écran :

-   La flèche vers la gauche (en haut à gauche) permet de sortir de ce mode
-   L’icône Bluetooth (en haut à gauche) permet de paramétrer la connexion, lancer le dialogue et de connecter plusieurs hubs (jusqu’à 4)
-   L’icône « Joy pad » (en haut à droite) permet de basculer en mode création d’interface
-   L’icône « play » (triangle vert en haut à droite) permet de lancer le programme
-   L’icône « stop » (carré rouge an haut à la droite) affiché quand un programme tourne. Il permet d’arrêter le programme  
    Sur le bas de l’écran :
-   7 palettes détaillées par la suite qui contiennent plusieurs blocs
-   Le rond blanc avec 3 points permet d’accéder à des raccourcis

## Connexion de plusieurs Hubs

Pour connecter plusieurs hubs / télécommandes, il faut d’abord connecter 1 par 1 les éléments puis les sélectionner :

[![](/media/archive/2024/72fd2a13536fd6011454676d.webp)](/media/archive/2024/original-d7a6afe346e2784a57861684.webp)

Nota : l’icône « crayon » permet de renommer le hub

## Raccourcis

En appuyant sur les 3 points sur la droite de l’écran, un menu supplémentaire apparait. Il permet d’accéder à certaines fonctions :

[![](/media/archive/2024/758c8c2c3d5ef48c55eff8a3.webp)](/media/archive/2024/original-ed38a062fac5b5c084baf400.webp)

![](/media/archive/2024/3a7e8766b0054bd886344835.webp)

## Liste des palettes

Sur le bas de l’écran, se présente 7 palettes. Chaque palette contient un type de commande

[![](/media/archive/2024/5dd32a12c0c1e7753446ad6d.webp)](/media/archive/2024/original-599dd8c0631980215027cd9f.webp)

[![](/media/archive/2024/7ee3ac05cc32cdfbb0d3aff9.webp)](/media/archive/2024/original-8a991bef4bc05ac0ddc39a84.webp)

**La palette jaune / bloc d’écoulement**

[![](/media/archive/2024/0e9429566d071479320f5783.webp)](/media/archive/2024/original-cd82d9f0a6f1538ceb9c2336.webp)

**La palette orange / bloc capteur**

[![](/media/archive/2024/d577b22867571a0ecc80e096.webp)](/media/archive/2024/original-15efbe7fc0f06995efbe9cd1.webp)

**La palette verte / bloc moteur**  
_Boucle ouverte ou fermée ?_

![](/media/archive/2024/f4d7632458cde49f5610b71f.webp)

Les deux icônes ci-dessus sont semblables : ils actionnent un moteur à une vitesse donnée.

-   Boucle ouverte : le système en boucle ouverte envoie sa commande mais ne contrôle pas son exécution, ni ne corrige
-   Boucle fermée : le système en boucle fermée envoie sa commande contrôle son exécution puis corrige si nécessaire.

Le système en boucle fermée nécessite un capteur en sortie. Ce capteur est intégré dans les moteurs tachymétriques et angulaires.

L’icône qui accompagne le bloc défini son fonctionnement :

[![](/media/archive/2024/d36a45bea29217d7f84bb695.webp)](/media/archive/2024/original-aa0ab0b27c8ce55198379ac3.webp)

_Liste des blocs « moteur »_

[![](/media/archive/2024/02322591a40ddbcf5ce3541f.webp)](/media/archive/2024/original-d684de3ccc97880b3734cfbb.webp)

**La palette violette / bloc son et lumière**

[![](/media/archive/2024/df7534165d17fa760bcc5f3f.webp)](/media/archive/2024/original-2a0c9eb7e4783c26f2bf4fb2.webp)

**La palette grise / bloc opération sur les données**

Variable locale ou globale ?

![](/media/archive/2024/6ccc34f7e208836731ab3442.webp)

Les deux icônes ci-dessus sont semblable : ils affichent la variable enregistrée.

-   Variable locale : la variable locale est comme son nom l’indique spécifique au programme ou au bloc composite dans lequel est enregistrée. Elle ne peut être lue qu’au même endroit (bloc ou programme) où elle a été créée ou modifiée.
-   Variable globale : la variable globale est quant à elle globale à tous les programmes/ blocs composites dans lesquels elle est enregistrée. Elle peut donc être modifiée / lue à n’importe quel endroit.

La variable globale est identifiée par la sphère sur l’icône.

![](/media/archive/2024/f54f6dbc4e33b7fca6704252.webp)

Les variables sont stockées dans une lettre. Un choix d’alphabet Grec ou Latin est proposé. Il y a donc 50 lettres possible.

_Liste des blocs « opération sur les données »_

[![](/media/archive/2024/38111227b6c78522fc2d7b49.webp)](/media/archive/2024/original-388e627d03f1d978ff7b014f.webp)

**La palette bleu / bloc personnalisation**

[![](/media/archive/2024/e0168152ca12d52cd552d7ff.webp)](/media/archive/2024/original-cb12b5e5aee35e009492ed91.webp)

_Paramétrage du sous-programme_  
La forme du sous-programme est spécifiée dans le haut de l’écran. Exemple :  
Instruction de couleur verte. Le crayon sur la droite donne accès à la fenêtre de paramétrage.

[![](/media/archive/2024/c5b0085a0ed4f5fc8ee1d287.webp)](/media/archive/2024/original-46ce2408bf5cef1880467f11.webp)

Le sous-programme peut prendre 3 formes :

[![](/media/archive/2024/e06ea84d785494fa1f8a3f4e.webp)](/media/archive/2024/original-150a1ac7427e51374d2c47ae.webp)

Une fois sélectionné, il n’est pas possible de changer la forme du sous-programme. Seule la couleur peut être modifiée.  
Pour plus d’information, consulter les exemples.

**La palette turquoise / bloc widget**

[![](/media/archive/2024/a10b647f5f0721f7e9f615e9.webp)](/media/archive/2024/original-d8e06766c9d7f5a81bbf8178.webp)

_Mode pads_  
Ce mode permet de créer une télécommande à partir de 3 types de boutons et des arrière-plans :

![](/media/archive/2024/e21d14c52c2b9106e214d394.webp)

[![](/media/archive/2024/1eed25cd33c13579efa7e2cc.webp)](/media/archive/2024/original-bdc226934e3dafd1b0a8e1a2.webp)

[![](/media/archive/2024/ef2ebfb23c251ad36103fd88.webp)](/media/archive/2024/original-44fa415e99264311674a398d.webp)

**Exemple 1**  
Le programme suivant lance le moteur dans un sens pour un temps donné puis fait une pause et retourne à sa position de départ  
Ce type de programme a été réalisé pour un train qui fait des aller-retours sur une voie unique et patiente en gare quelques secondes avant de repartir dans l’autre sens.

![](/media/archive/2024/4abc382ce4b5edbcf31ca8ec.webp)

_Décryptage :_

[![](/media/archive/2024/c782e44d0401f2ef062a753e.webp)](/media/archive/2024/original-c46e980034eb616b3a55ca4a.webp)

**Exemple 2**  
Le programme suivant se lance à l’appuie sur le bouton vert. Ensuite, le moteur est commandé par un variateur si le bouton rouge n’est pas actif.  
Ce type de programme a été réalisé pour commander un train via un tableau de bord

[![](/media/archive/2024/df4b51df051a119e616d5f53.webp)](/media/archive/2024/original-e703f652074c3dad57ea8823.webp)

_Décryptage :_

[![](/media/archive/2024/7fa8fa77e7a4728fe7e25176.webp)](/media/archive/2024/original-ad7d10ccf2176a7ee5aed1a4.webp)

**Exemple 3**  
Ce programme a été réalisé pour un [GBB](/articles/le-grand-bidule-a-balles/) qui contient un train qui fait des aller-retours sur une voie unique et patiente en gare pour le chargement avant de repartir dans l’autre sens. Il utilise le capteur de couleur / distance pour localiser le train sur la voie.

![](/media/archive/2024/7625005ceba11e5ffd2fa158.webp)

Le programme contient 2 autres « Contrôle programme principal » pour les couleurs rouge et bleu. Ils ne sont pas détaillés ici, ils sont sur le même principe que le vert.

[![](/media/archive/2024/90ed9bb5a872b205c7d42095.webp)](/media/archive/2024/original-2d5d9cb843b07bc161761e8b.webp)

_Décryptage sous-programme 4 :_

[![](/media/archive/2024/d8802a5ff7ac50d330b34033.webp)](/media/archive/2024/original-e7143f3714d85b7420db8f02.webp)

_Décryptage programme principal :_

[![](/media/archive/2024/adc3bee203800fa567c7af70.webp)](/media/archive/2024/original-d8351f3d82bcc6a591426cbc.webp)

L’avantage de mettre la vitesse dans une variable est qu’elle est facile et rapide à changer et sur tout le programme.

_Décryptage Contrôle programme principal « vert » :_

[![](/media/archive/2024/d8802a5ff7ac50d330b34033.webp)](/media/archive/2024/original-e7143f3714d85b7420db8f02.webp)

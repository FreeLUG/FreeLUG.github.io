---
title: "Installer LDraw et un éditeur de modèles"
permalink: "/articles/installer-ldraw-et-un-editeur/"
section: "/themes/cad/"
published_at: "2026-11-29T12:41:06Z"
authors: [ "Laurent Ellerbach" ]
description: "Installer la bibliothèque de pièces LDraw et choisir un éditeur pour créer des modèles virtuels."
---

LDraw désigne notamment une bibliothèque de pièces et un format de fichiers pour construire des modèles virtuels. Pour créer un modèle, il faut aussi un éditeur compatible. Les logiciels et la bibliothèque sont des projets communautaires indépendants du groupe LEGO.

## Windows : installation groupée

1. Ouvrez le [guide Windows de LDraw](https://www.ldraw.org/article/104.html) et téléchargez l’**All-In-One-Installer** depuis cette page officielle.
2. Lancez l’installateur et suivez ses instructions. Sélectionnez la bibliothèque de pièces et au moins un éditeur, par exemple LeoCAD ou LDCad : certains éditeurs ne sont pas sélectionnés par défaut.
3. Lancez l’éditeur choisi. S’il demande l’emplacement de la bibliothèque, indiquez le dossier LDraw installé, celui qui contient notamment les dossiers `parts` et `p`.
4. Créez un petit modèle, enregistrez-le et rouvrez-le pour vérifier votre installation.

L’installateur groupé peut contenir des versions plus anciennes que celles des sites des logiciels. Vérifiez les mises à jour disponibles avant de les installer.

## macOS et Linux : installation séparée

1. Installez [LeoCAD](https://www.leocad.org/) depuis son site officiel, en choisissant la version adaptée à votre système. Son installateur inclut une bibliothèque LDraw.
2. Ouvrez LeoCAD, créez un petit modèle, puis enregistrez-le et rouvrez-le.
3. Pour partager une bibliothèque à jour avec d’autres outils, téléchargez `complete.zip` sur la [page officielle des mises à jour](https://library.ldraw.org/updates) et extrayez-le dans un dossier de votre choix. Le dossier `ldraw` obtenu contient notamment `parts` et `p`. Dans les préférences de LeoCAD, indiquez ce dossier comme bibliothèque personnalisée.

Les [instructions LDraw pour macOS](https://www.ldraw.org/help/getting-started/mac.html) et le [guide de démarrage général](https://www.ldraw.org/help/getting-started.html) détaillent les autres possibilités. Sous Windows ou Linux, [LDCad](https://www.melkert.net/LDCad/docs/start) est un autre éditeur : il peut utiliser `complete.zip` directement ou sa version décompressée.

Pour les mises à jour et les pièces non officielles, consultez [Mettre à jour sa bibliothèque LDraw](/articles/mettre-a-jour-sa-bibliotheque-ldraw/). L’[ancien guide LDraw et MLCAD](/articles/installation-de-ldraw-et-mlcad-sous-windows/) reste disponible comme archive, mais ses installateurs sont obsolètes.

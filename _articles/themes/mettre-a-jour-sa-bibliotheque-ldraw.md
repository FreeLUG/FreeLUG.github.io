---
title: "Mettre à jour sa bibliothèque LDraw"
permalink: "/articles/mettre-a-jour-sa-bibliotheque-ldraw/"
section: "/themes/cad/"
published_at: "2026-11-29T12:41:06Z"
authors: [ "Erik \"brickerik\" Amzallag", "Laurent Ellerbach" ]
description: "Comment obtenir les pièces officielles récentes et utiliser les pièces non officielles de la bibliothèque LDraw."
source_id: 646
source_url: "https://www.freelug.org/spip.php?article646"
archive_notice: false
---

La bibliothèque LDraw s’enrichit de pièces créées et vérifiées par des bénévoles. La mettre à jour permet de disposer des nouvelles pièces officielles et des corrections apportées aux fichiers existants. Si vous débutez, consultez d’abord notre [guide d’installation](/articles/installer-ldraw-et-un-editeur/).

## Mettre à jour la bibliothèque officielle

1. Repérez la bibliothèque utilisée par votre logiciel : il peut s’agir d’un dossier, d’une archive ZIP ou d’une bibliothèque intégrée à l’application. Consultez ses préférences ou sa documentation.
2. Sauvegardez vos modèles et toute bibliothèque personnalisée avant de modifier votre installation, puis fermez les logiciels qui l’utilisent.
3. Sur la [page des mises à jour LDraw](https://library.ldraw.org/updates), téléchargez **Complete LDraw.org Library Zip archive (complete.zip)**. Cette archive complète comprend les mises à jour officielles publiées ; sous Windows, un installateur de la bibliothèque complète est également proposé.
4. Si votre logiciel utilise une bibliothèque décompressée, extrayez l’archive dans un nouveau dossier et vérifiez que le dossier `ldraw` contient notamment `parts` et `p`. Configurez ensuite le logiciel pour utiliser ce dossier. S’il accepte directement une archive ZIP, indiquez-lui le nouveau fichier selon sa documentation.
5. Redémarrez le logiciel et vérifiez qu’il trouve les pièces. Certains éditeurs doivent actualiser leur catalogue ou leur cache ; consultez leur documentation avant de modifier ou de supprimer un fichier d’index.

Gardez l’ancienne bibliothèque jusqu’à avoir vérifié votre installation. Ne remplacez pas aveuglément une bibliothèque personnalisée : conservez séparément vos pièces personnelles et non officielles. La page LDraw propose aussi des archives de mises à jour individuelles ; elles supposent de connaître la version installée et d’appliquer les mises à jour manquantes. La bibliothèque complète est généralement plus simple pour repartir d’une version à jour.

[LeoCAD](https://www.leocad.org/docs/library) inclut une bibliothèque et permet aussi de sélectionner un dossier ou un ZIP dans ses préférences. [LDCad](https://www.melkert.net/LDCad/docs/start) peut utiliser directement `complete.zip` ou son dossier extrait. D’autres logiciels, notamment Studio, peuvent gérer leur propre catalogue : mettre à jour un dossier LDraw externe ne met pas nécessairement leur catalogue à jour.

## Pièces non officielles

Le [Parts Tracker](https://library.ldraw.org/tracker) permet de chercher des pièces en cours de validation et de télécharger les fichiers non officiels. Une pièce peut dépendre de sous-pièces ou de primitives : vérifiez leurs dépendances et suivez la documentation de votre logiciel pour les installer, sans écraser vos fichiers personnalisés.

Ces pièces peuvent être incomplètes ou changer avant leur publication officielle. Un modèle qui les utilise peut donc nécessiter des corrections par la suite. Conservez une copie de vos fichiers et vérifiez à nouveau le modèle après une mise à jour.

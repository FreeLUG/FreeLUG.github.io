---
title: "Comment réaliser des notices de constructions avec le logiciel Lpub ?"
permalink: "/articles/comment-realiser-des-notices-de-constructions-avec-le-log\
  iciel-lpub/"
section: "/themes/cad/"
published_at: "2004-11-15T18:19:53Z"
authors: [ "Laurent Ellerbach" ]
description: "Réaliser de belles notices de montages devient facile avec l’aide
  du logiciel Lpub créé par Kevin Clague."
source_id: 324
source_url: "https://www.freelug.org/spip.php?article324"
archive_notice: false
---

> **Archive historique**, publiée à l’origine le 15 novembre 2004. Elle décrit une ancienne version de LPub et des outils qui ne correspondent plus aux interfaces actuelles. Pour créer une notice aujourd’hui, consultez le [guide BrickLink Studio](/articles/creer-une-notice-avec-bricklink-studio/).

Réaliser de belles notices de montages devient facile avec l’aide du logiciel Lpub créé par Kevin Clague.

Tous les logiciels requis se trouvaient dans l’installateur complet des outils Ldraw. Le fichier était assez gros, environ 45 Mo.

## Modélisation du modèle

Tout d’abord, il vous faut modéliser votre créations avec [Mlcad](http://www.lm-software.com/mlcad/) [^1], sans oublier d’inclure les étapes de constructions. Pour se faire, 3 boutons à connaitre :  
**–** Bouton Etape, Permet de séparer les étapes de constructions.

![](/media/archive/2004/200077d61706ae2e1b491e70.webp)

**–** Bouton Rotation, pour tourner la vue pendant la construction afin de pouvoir positionner les piéces plus facilement.

![](/media/archive/2004/5cf96c3f52d277d461e52b80.webp)

**–** Bouton Fin de rotation, pour revenir à la position de départ.

![](/media/archive/2004/9afc2d336119d77c92d46e19.webp)

## Création d’un fichier de configuration

-   Note : Pour ce tutorial, vous pouvez utiliser le fichier exemple, comprenant un modèle MLcad avec les étapes de constructions et de rotations.
    
    [![](/media/archive/2003/970b29e12b6dbb38ebdd38d7.svg)](https://www.freelug.org/IMG/zip/Fichier_exemple.zip "Zip - 583 octets")
    
    **Fichier Exemple**
    

Démarrez Lpub, puis ouvrez le fichier Mlcad créé. ("File —> Open Ldraw File").  
Choisissez ensuite les paramètres suivants :  
**–** Sur l’onglet L3p, Sélectionnez "Model —> Render quality" et choisissez "High".  
**–** Sur l’onglet POV, allez sur "Rendering —> Quality" et sélectionnez "Media and Radiosity (medium)". Si votre plan est long, laissez le paramètre "Media and Radiosity (low)".  
**–** Sur l’onglet "Building Instructions —> Steps" rentrez les valeurs ci-dessous :

![](/media/archive/2004/86a126811aa2cdebdf46d47e.webp)

**Réglages**

Vous pouvez enregistrer vos options choisies pour éviter de les redéfinir à chaque notice. Utilisez la commande : "File —> Save Config As ..."

## Création de la notice

Lancez ensuite la procédure de rendu avec "Generate -> Instruction Images". Patientez quelques minutes et vos étapes de constructions sont créées.

Réassemblez les images et les BOM (Piéces nécessaires à la construction de l’étape) à l’aide de la commande "Generate —> Layout". Rajouter ensuite les légendes, commentaires et titres avec le logiciel de retouche d’images de votre choix.

Vous pouvez aussi exporter votre modèle sous forme de page web en cliquant sur "Generate —> Screen Web Pages".

Et surtout, n’oubliez pas de faire partager vos créations en les mettant en ligne sur [BrickShelf](http://www.brickshelf.com/) ou un site perso.

Bonnes constructions !

[^1]: Logiciel de modélisation 3D Lego

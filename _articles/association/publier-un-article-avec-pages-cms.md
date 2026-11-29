---
layout: article
title: "Publier un article avec Pages CMS"
permalink: "/articles/publier-un-article-avec-pages-cms/"
published_at: "2026-11-28T15:11:49Z"
authors: []
description: "Un guide pour créer et modifier les articles du site FreeLUG avec Pages CMS, sans écrire de code."
section: "/association/les-outils-informatiques/"
---

Vous souhaitez partager une création, une technique de construction ou un compte rendu ? Le site FreeLUG se modifie avec **Pages CMS**, un éditeur en ligne qui permet de rédiger les articles, d’ajouter des images et de choisir leur rubrique sans écrire de code.

Pages CMS remplace l’ancienne interface de rédaction SPIP. Les échanges entre passionnés et la préparation des expositions restent sur le [forum FreeLUG](https://forum.freelug.org/), notamment dans la rubrique [Expositions & Rencontres](https://forum.freelug.org/c/communaute/communaute-expo/13).

## 1. Obtenir un accès et se connecter

Il faut un compte GitHub et une autorisation de modification du dépôt du site. L’adhésion à FreeLUG ne donne pas automatiquement cet accès. Si vous souhaitez contribuer ou si le dépôt n’apparaît pas, contactez [admins@freelug.org](mailto:admins@freelug.org).

1. Ouvrez [app.pagescms.org](https://app.pagescms.org) et connectez-vous avec votre compte GitHub.
2. Autorisez l’application Pages CMS à accéder au dépôt **FreeLUG/FreeLUG.github.io**. L’approbation d’un propriétaire de l’organisation peut être nécessaire.
3. Sélectionnez ce dépôt, puis la branche à modifier. **main** est la branche publiée : vérifiez ce choix avant d’enregistrer.

Il n’est pas nécessaire d’installer Git ou de modifier les fichiers à la main.

## 2. Choisir la bonne collection

Le menu propose trois collections d’articles :

- **Articles — Association** : vie de l’association, fonctionnement et guides pratiques ;
- **Articles — Régions** : rencontres, réalisations et comptes rendus régionaux ;
- **Articles — Thèmes** : créations, techniques, revues et sujets liés aux thèmes LEGO.

Choisissez la collection correspondant à la rubrique principale de votre article. Pour modifier un article existant, retrouvez-le dans cette collection et ouvrez sa fiche.

Les autres entrées du menu servent à modifier l’**Accueil**, les **Rubriques**, les **Auteurs**, la **Navigation et cartes des rubriques** et la **Page introuvable**. Pour publier un article, restez dans l’une des trois collections d’articles.

## 3. Remplir la fiche de l’article

Pour un nouvel article, utilisez la commande d’ajout de la collection, puis renseignez les champs :

- **Titre** : un titre clair qui décrit le sujet ;
- **Adresse de l’article** : une adresse unique, par exemple `/articles/ma-creation/`, en minuscules, sans accents ni espaces, et terminée par `/` ;
- **Rubrique** : la rubrique dans laquelle l’article doit apparaître ;
- **Date de publication** : la date et l’heure de publication ;
- **Auteurs** : les noms publics des personnes qui ont rédigé l’article ;
- **Résumé et description pour les moteurs de recherche** : quelques phrases pour présenter le sujet ;
- **Contenu** : le texte de l’article.

**Ne modifiez pas l’adresse d’un article déjà publié**, même si vous corrigez son titre. Les liens existants doivent continuer à fonctionner.

Les champs **Identifiant historique** et **Publication d’origine** sont réservés aux contenus repris de l’ancien site. Ils sont en lecture seule et restent vides pour un nouvel article.

## 4. Rédiger et ajouter des images

Le champ **Contenu** propose un éditeur visuel et un mode source Markdown. Vous pouvez structurer votre texte avec des titres, des paragraphes, des listes et des liens. Le mode visuel suffit pour rédiger un article courant.

Pour ajouter une image, utilisez la médiathèque de l’éditeur : sélectionnez un fichier existant ou téléversez votre image, puis insérez-la dans le contenu. Les images sont conservées dans la médiathèque du site.

### Préparer un texte facile à lire

- commencez par quelques phrases qui présentent le sujet et ce que le lecteur va découvrir ;
- organisez la suite avec des titres descriptifs et des paragraphes courts ; le titre de l’article étant déjà affiché, inutile de le répéter comme titre principal dans le contenu ;
- expliquez les sigles et les termes techniques lors de leur première utilisation ;
- pour un compte rendu, précisez le lieu, la date, les participants et les réalisations présentées ;
- distinguez les informations vérifiées de vos impressions personnelles et citez vos sources ;
- donnez des intitulés explicites aux liens, plutôt que « cliquez ici » ;
- relisez l’orthographe, les noms, les dates et les liens avant d’enregistrer.

Les appels à participation et les échanges en cours ont leur place sur le forum. Un article du site permet de garder une présentation ou un compte rendu que l’on pourra retrouver dans la durée.

### Choisir et décrire les images

- utilisez vos propres photos ou des images pour lesquelles vous avez une autorisation ;
- réduisez le poids des images avant de les envoyer, sans les rendre illisibles ;
- ajoutez un texte alternatif décrivant les images utiles à la compréhension ;
- citez vos sources et donnez un lien lorsque vous présentez une création ou un article d’un autre auteur ;
- relisez votre texte et vérifiez les liens.

Une légende peut préciser ce que montre une photo et créditer son auteur. Pour une image purement décorative, laissez le texte alternatif vide ; pour une image informative, décrivez l’information utile sans vous limiter au nom du fichier. Évitez de placer une information essentielle uniquement dans une image.

La première image du contenu sert automatiquement de vignette dans les listes d’articles. Sans image, le logo FreeLUG est utilisé : il n’y a pas de champ de vignette supplémentaire à remplir.

## 5. Relier l’article à son auteur

Le champ **Auteurs** affiche les crédits de l’article, mais ne suffit pas à l’ajouter à un profil.

Si vous disposez d’un profil dans **Auteurs**, ouvrez-le et sélectionnez la publication dans **Articles de cet auteur — Association**, **— Régions** ou **— Thèmes**, selon la collection choisie. Utilisez le même nom public dans le profil et dans les crédits de l’article.

Cette sélection permet de retrouver l’article depuis le profil et de relier le crédit au bon auteur. Pour un article écrit à plusieurs, chaque profil concerné doit sélectionner la publication.

## 6. Enregistrer et vérifier la publication

Enregistrez les modifications dans Pages CMS. Sur la branche **main**, elles déclenchent la construction et les contrôles du site, puis sa publication si ces contrôles réussissent. L’affichage public n’est donc pas immédiat.

Après la publication, ouvrez l’article sur le site et vérifiez le texte, les images, les liens et sa présence dans la bonne rubrique. Les listes d’articles se mettent à jour automatiquement : vous n’avez pas à modifier la navigation pour chaque nouvelle publication.

Un enregistrement sur une autre branche ne publie pas automatiquement le site principal. Si la publication échoue ou si une erreur apparaît dans l’éditeur, conservez le message d’erreur et contactez [admins@freelug.org](mailto:admins@freelug.org).

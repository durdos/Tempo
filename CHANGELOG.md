# Tempo · notes de version

La version se lit en quatre chiffres au plus : **grosse refonte** · **nouveauté pratique** · **petite retouche** · **correctif**.
Exemple : de 5.5.2 à 5.5.2.1, un correctif ; à 5.5.3, une retouche ; à 5.6.0, une nouveauté ; à 6.0.0, une refonte.

L'ancien numéro (23 à 131) est indiqué entre parenthèses.

Le 11 décembre 2026, les numéros de Tempo 5 ont été remis en règle : une retouche de design ou un réglage fait monter le troisième chiffre, et le deuxième ne bouge que pour une vraie nouveauté (quelque chose qu'on ne pouvait pas faire avant). L'ancien numéro est indiqué entre parenthèses (« avant 5.22.0 »).


## 5.17.0

**Tes courses du midi, pour les midis Auchan.**

- Chaque midi Auchan arrive avec **ce que tu achètes** : les articles et les quantités, rangés par rayon (traiteur, frais, épicerie, fruits et légumes), et à part ce que tu as déjà (sauce soja, cacahuètes…). Juste en dessous, **Au bureau** : comment le monter et le réchauffer.
- La section **Tes courses du midi** montre tes prochains midis Auchan, jour par jour. Tu coches au magasin, le compteur te dit ce qu'il reste, « Copier la liste » la met dans tes notes.
- Le bouton **Ce que j'achète** ouvre la liste du midi depuis Ton prochain midi, depuis chaque midi de Ta semaine et depuis la carte Ton midi de l'accueil.
- La liste et la façon de faire vivent dans ton Sheet, onglet Repas (colonnes Courses et Au bureau). /recette les envoie avec chaque midi Auchan ; renvoyer le même midi sans liste garde celle qui est déjà là.
- Le batch ne montre plus de liste de courses sur la page (tu l'as déjà dans la conversation avec /recette) : elle reste dans la fiche du plat.

## 5.16.0

**Chaque plat a un titre, et sa liste de courses.**

- **Un titre court** pour chaque plat (« Porc soja gingembre cacahuète »), avec ce qu'il y a dans l'assiette en dessous (« riz jasmin, haricots verts »). Partout : Ton prochain midi, Ta semaine, Tes plats, la fiche du plat et l'accueil. /recette l'envoie désormais ; pour les anciens plats, Tempo prend ce qui précède la première virgule du nom.
- **Tes courses**, juste sous Ton prochain midi : pour chaque plat qui arrive, la liste de ce qu'il faut acheter, rangée par rayon (fruits et légumes, boucherie, frais, surgelés, épicerie), avec les quantités, et à part ce qui est sûrement déjà dans tes placards. Tu coches au fur et à mesure dans le magasin, et le compteur te dit ce qu'il reste. Les cases restent cochées sur ton téléphone. « Copier la liste » la met en texte pour tes notes.
- La liste s'ouvre aussi en un tap depuis Ton prochain midi, chaque midi de Ta semaine, la fiche du plat et la carte Ton midi de l'accueil.
- /recette envoie la liste complète du plat (onglet Plats, colonnes Titre et Courses). Pour les plats déjà là, Tempo la fabrique à partir de leurs ingrédients.
- Le dimanche, Ta semaine montre directement la semaine qui arrive quand celle en cours n'a plus de midi prévu.
- Un plat renvoyé par /recette sans ses ingrédients garde ceux qu'il avait.
- La page Alimentation passe au même style que l'accueil sur ordinateur (angles droits, filets, étiquettes en capitales), et les liens soulignés de Ton prochain midi deviennent de vrais boutons : Liste de courses (principal) et Fiche du plat (secondaire).

## 5.15.3

**L'accueil parle la même langue que la barre latérale (sur ordinateur).**

- Les cartes de l'accueil perdent leurs coins arrondis et leurs ombres : elles sont collées en grille et séparées par le même filet fin que la barre.
- Les petites étiquettes des cartes (Ta nuit, Dernière séance, Ton année…) et la date au-dessus de "Bonjour" passent en police à chasse fixe et en capitales, comme "À venir" et "Dernières séances" dans la barre.
- Rien ne change sur téléphone, ni sur les autres pages.

## 5.15.2.1

**Les bilans du dimanche se mettent à jour.**

- Le mode hors connexion gardait pour toujours la première version d'un bilan lue depuis durdos.github.io/bilans : un bilan corrigé après coup ne s'affichait jamais dans Cycle muscu › Bilans (sur Firefox, sur le téléphone…), et un nouveau bilan pouvait ne pas apparaître.
- Les bilans passent maintenant par le réseau d'abord, avec une adresse qui change à chaque fois pour que GitHub ne renvoie pas une vieille copie. La copie ne sert que sans réseau.
- **À garder dans les prochaines versions** : le bloc `/bilans/` de `sw.js`. Si `sw.js` est regénéré ailleurs, il faut l'y reporter, sinon le problème revient.

## 5.15.2

**Un bouton principal, un bouton secondaire.**

- **Principal** (ce qui fait avancer : Valider, Démarrer, Je le mange aujourd'hui, Voir la séance…) : noir chromé en clair. En sombre, il s'inverse en chrome argent avec le texte noir, pour qu'on le repère tout de suite.
- **Secondaire** (les à-côtés : Modifier, Sélectionner, Synchroniser l'agenda, Masquer l'exemple, Plus tard…) : un verre clair avec un filet chromé en clair, un verre fumé avec un filet blanc en sombre. Même forme, même reflet, même grain que le principal.
- Les boutons qui suppriment gardent leur texte rouge, en style secondaire.
- **Le reflet ne reste plus figé au milieu des boutons.** Sur téléphone, il passe maintenant à chaque appui, puisqu'il n'y a pas de survol au doigt.

## 5.15.1

**Le téléphone suit la nouvelle barre latérale.**

- **Barre du bas** : noire chromée, comme le rail sur ordi. Accueil, Entraînement, la séance du jour au centre (bouton chromé clair), Corps, Menu. L'univers où tu es s'allume dans la case chromée.
- **Menu** : le même panneau que sur ordi. En haut, tes cinq univers dans une bande noire (Accueil, Séances, Progression, Corps, Claude) ; en dessous, les pages, les listes vivantes, la carte d'avancement et le bouton de l'action du moment. Le menu s'ouvre sur l'univers de la page où tu es, et tu passes d'un univers à l'autre sans quitter le menu. Réglages et l'état du Sheet en bas.
- **Le logo de Tempo** en haut de l'accueil et du menu, à la place de la petite boule.

## 5.15

**Chaque séance de muscu a un vrai nom.**

- Plus de « Haut A », « Bas B », « Bonus » ou « OA » comme nom : une séance s'appelle comme ses deux mouvements principaux (« Tractions et rowing poitrine appuyée », « Soulevé de terre roumain et hip thrust »). L'échauffement et le cardio ne comptent pas.
- **Pour le futur** : Tempo nomme ainsi toute séance de muscu qui arrive avec un code, d'où qu'elle vienne (/muscle, /sport, une saisie à la main).
- **Pour le passé** : sur la page Séances, une carte montre les séances qui portent encore un code, avec leur nouveau nom, et les renomme toutes d'un tap (« Renommer »). « Plus tard » la masque jusqu'à la prochaine ouverture.
- Le type (Haut A, Bas B, bonus) reste rangé dans l'étiquette du cycle : regroupements, filtres et suivi du cycle continuent de marcher comme avant.

## 5.14.3

- **Barre latérale à la bonne taille** : le texte était plus gros que celui des pages (15 px contre 14). Pages et listes passent à 13,5 px, les sous-titres à 11,5 px, les intitulés de section à 10,5 px, le titre du panneau à 23 px. Champ de recherche, interrupteurs, anneaux, carte et bouton noir réduits dans les mêmes proportions.
- **Accueil** : « Aujourd'hui » ne montre plus que la séance du jour. La prochaine séance passe en tête de « À venir », avec sa date complète (« demain », « jeu. 24 », « ven. 15 janv. ») et son heure.
- **Entraînement** : trois dernières séances au lieu de deux, maintenant que la place le permet.

## 5.14.2

- **Un seul style de bouton** : tous les boutons d'action prennent le style du bouton noir de la barre (« Prochaine séance ») : noir chromé, coins de 16 px (12 px pour les petits), un reflet qui passe au survol, et l'animation en grains. Nouvelle séance, Voir la séance, Masquer l'exemple, Préparer, Coller de Claude, Synchroniser, les boutons des fiches… Les boutons qui suppriment gardent un texte rouge.
- Les filtres, les onglets (Semaine, Mois…) et les petits boutons ronds (flèches, fermer) gardent leur forme : ce sont des sélecteurs, pas des actions.
- **Planning** : dans les colonnes des jours, l'heure et le statut passent à la ligne au lieu de chevaucher le nom de la séance (depuis la nouvelle barre, les colonnes sont un peu plus étroites).

## 5.14.1

- **Une vraie barre latérale** : collée au bord gauche, du haut en bas de l'écran, sans arrondi ni marge, avec un simple filet à droite.
- **Le logo de Tempo** en haut à gauche du rail, à la place de la boule grise.
- **Pictos plus petits** dans la barre (pages, sports, rail, boutons).
- **Les boutons de la barre s'animent** comme les autres boutons de Tempo : pages, rail, « + », recherche et bouton noir.
- **Fin du curseur maison** : la souris redevient la flèche normale. Les animations des boutons restent.

## 5.14

**Nouvelle barre latérale sur ordi, une recherche partout, et des interrupteurs pour tes sports.**

- **Deux étages** : à gauche, un rail noir avec tes univers (Accueil, Entraînement, Progression, Corps, Claude). La case chromée glisse jusqu'à l'univers où tu es. En bas, Réglages et ton avatar, avec un point vert quand le Sheet est à jour.
- **Le panneau change avec l'univers** : ses pages avec leurs compteurs, puis des listes vivantes. Accueil : aujourd'hui (séance, midi, nuit), à venir, dernières séances. Entraînement : tes sports et tes dernières séances. Progression : tes records récents. Corps : ta dernière pesée et ta semaine. Claude : les Préparer, tes bilans du dimanche. Les anneaux suivent le sens des chiffres : vert c'est bien, rouge c'est à surveiller.
- **En bas du panneau** : une carte d'avancement (ta semaine, ton cycle muscu, ta sensation sur 4 semaines, ton sommeil ou ton prochain bilan) et le bouton noir de l'action du moment, aussi au clavier avec ⌘ Entrée.
- **Recherche ⌘K** (Ctrl K sur PC) : une page, une séance ou un exercice. Flèches pour choisir, Entrée pour ouvrir, Échap pour fermer.
- **Tes sports** : chaque interrupteur masque ou remet un sport dans la liste des séances. Plusieurs à la fois, et Tempo s'en souvient. Une ligne sur la page Séances rappelle ce qui est masqué, avec « Tout afficher ».
- Sur téléphone, rien ne change : ta barre du bas reste la même.

## 5.13.1

**La fiche du plat est là où tu notes ton midi.**

- Quand tu touches « Mangé » (en haut de la page ou sur un jour de « Ta semaine »), le « Tu as aimé ? » laisse la place à la fiche du plat : C'est bon, Facile à faire, Envie d'en remanger. Tu ne la remplis qu'une fois.
- Le même plat le lendemain : rien à renoter, Tempo reprend ta fiche et ne te demande plus que ta faim après le repas (elle change d'un jour à l'autre).
- Pour un plat Auchan ou mangé ailleurs, seulement C'est bon et Envie.
- Ta note « C'est bon » remplit aussi l'avis du midi dans le Sheet, que /recette lit.
- Dans « Ta semaine », le nom d'un plat ouvre sa fiche, avec sa note à côté.

## 5.13

**Nouveauté : une vraie fiche pour chaque plat, et une pour chaque aliment.**

- **Fiche plat** : touche un plat dans « Tes plats » (ou « Noter ce plat » sous ton midi). Tu le notes une fois sur trois barres : c'est bon, c'est facile à faire, tu as envie d'en remanger. Plus ton avis en quelques mots. Tu y vois aussi ses protéines et calories face à ta cible, ce qu'il y a dedans, combien de fois tu l'as mangé et ta satiété moyenne.
- **Le remanger sans tout renoter** : « Je le mange aujourd'hui » ou « Demain » depuis la fiche, et le midi est rempli avec ce plat. S'il n'y a rien de prévu aujourd'hui, le haut de la page propose « Je mange un de mes plats » : la liste de tes plats en un tap, ou un nouveau plat (nom, protéines, calories).
- **Fiche aliment** : dans une fiche plat, touche un ingrédient. J'adore, J'aime, Bof mais je mange, ou Jamais. Avec « Jamais », Tempo te montre tes plats qui en contiennent : tu le fais sans (le midi s'appelle alors « … (sans coriandre) »), ou tu écartes le plat. Les aliments de « Tes goûts » s'ouvrent pareil, et tu peux en ajouter un toi-même.
- **Écarter un plat** : il sort de ta liste (filtre « Écartés » pour le retrouver ou le remettre), et /recette ne le propose plus.
- **Tes plats** : la carte devient ta bibliothèque, triée par envie puis par date. Filtres Tous, À refaire (envie 4 ou 5), Faciles (4 ou 5), Écartés. Un plat mangé ailleurs ou chez Auchan y entre aussi, et dès que tu le notes il est rangé dans le Sheet.
- **Tout est dans ton Sheet** : l'onglet Plats gagne sept colonnes (Bon, Facile, Envie, Statut, Sans, Mon avis, Noté le), l'onglet Aliments garde tes avis. « Préparer /recette » ajoute tes fiches à la fin du message, pour que /recette respecte tes notes, tes plats écartés et ce que tu fais sans.

## 5.12.1.1

- Les tuiles du haut (Force, Volume, Calories, Muscle) et celles du cycle (Tonnage, Sensation, Records) passent au nouveau dessin et se lisent au doigt, avec leur chiffre en sable et la date de chaque point.
- Le chiffre en sable emporte son unité (kg, %, séries…) et la carte ne bouge plus d'un pixel pendant la lecture : avant, un chiffre plus long pouvait faire passer la pastille à la ligne et décaler le graphique sous le doigt.
- Sur les petites courbes, la date s'affiche au-dessus du point, dans la carte.

## 5.12.1

- Toutes les courbes sont maintenant dessinées comme dans la maquette : trait dégradé, aire, graduations à droite, première et dernière date, point du jour qui apparaît après que la courbe s'est tracée.
- Elles se lisent toutes pareil : le point suit la ligne sous ton doigt, la suite s'efface, les séances apparaissent, la date s'affiche dessous. Tu lâches, tout se rembobine. Appui long puis glisse : l'écart entre deux dates.
- Le chiffre de la carte se reforme en sable pendant que tu glisses, comme sur Volume par semaine dans la maquette (sur les courbes et sur les barres).
- Ta nuit : de nouveau une courbe, plus grande, avec la ligne des 7 h et la lecture au doigt (les heures et les minutes changent).
- Sur iPhone : le doigt reste sur le graphique quand tu glisses à l'horizontale, la page ne défile plus à sa place.

## 5.12

- Le fil, sur les graphiques : tu poses le doigt et tu glisses, le point suit la courbe et le chiffre de la carte défile comme un compteur, avec la date sous ton doigt. Tu lâches, tout revient à aujourd'hui en repassant par chaque séance.
- Appui long puis glisse (à la souris : clic et glisse) sur une courbe dont la carte a un chiffre : l'écart entre deux dates.
- Sur les barres, celle sous ton doigt s'allume, ses voisines montent en vague et les autres s'effacent.
- Partout : progression par exercice, poids et mesures du corps, mensurations, sommeil (nuits, VFC, pouls), calories, midis, volume par semaine, toi contre le plan, bilan de l'année, courbe d'un exercice et d'une mesure.
- Ta nuit, sur l'accueil : tes 7 nuits en vraies barres, une par nuit, plus grandes et dans les couleurs de Tempo, à la place de la petite courbe.
- La pastille, sur ordinateur : le curseur devient un point qui entoure le bouton survolé (le bouton se laisse un peu attirer), devient la barre de lecture sur une courbe et un trait dans un champ. Rien ne change sur téléphone.

## 5.11.4.1

- L'effet sable marche enfin sur « Voir la séance » sur l'accueil, et sur tous les boutons qu'il avait ratés : « Ouvrir le planning », les flèches des cartes de l'accueil, la barre d'onglets et son bouton +, « Mesurer », « Ajouter », « Aujourd'hui », « Retour », les années du bilan, les objectifs de la semaine et les numéros de séance dans l'éditeur.
- Les libellés cachés de la barre d'onglets ne s'affichent plus en grains au survol.

## Tempo 5 · la DA Lignes : noir, blanc, chrome et 3D

- **5.11.4** · 2026-12-16 · les boutons prennent le look de la maquette « Le sable ». Principal en noir laqué, secondaire en gris clair mat, segments et onglets avec un bloc noir pour le choix, pastilles choisies en noir, suppression en rouge doux, boutons un peu plus grands (48 px). Sur la photo de la prochaine séance et dans la barre flottante, le bouton est la pilule noire cerclée de clair. En sombre, la famille s’inverse (principal blanc, secondaire translucide)
- **5.11.3.2** · 2026-12-16 · au repos, les boutons montrent de nouveau le vrai texte, aussi net qu’avant (en grains, « Voir la séance » sortait un peu plus gras et moins lisse). Les grains ne prennent le relais que quand ça bouge : ton doigt dessus, un appui, un texte qui change, la petite vague, puis le vrai texte revient dès que tout est en place
- **5.11.3.1** · 2026-12-16 · les boutons en grains vérifiés un par un (367 boutons sur 28 écrans, en clair, en sombre et sur ordinateur). Sur l’accueil, Tonnage, Charge et Calories ne se mélangent plus quand la page se redessine (Charge montrait les grains de Tonnage et Calories restait vide). Les chiffres d’une pastille choisie (« Tous 52 ») gardent leur gris, et chaque lettre se place exactement là où la page la met, chiffres alignés compris
- **5.11.3** · 2026-12-16 · les boutons en grains. Le texte et l’icône de chaque bouton (principaux, secondaires, ronds, segments, onglets, pastilles) sont redessinés en milliers de grains, dans la vraie police de Tempo : au repos c’est net, comme avant ; quand ton doigt passe dessus, il creuse dans le texte et les grains se remettent en place derrière ; un appui les fait sauter autour du doigt. Quand un bouton change de texte ou d’état (« Envoi au Sheet… », le segment choisi qui passe en blanc), les grains se réorganisent au lieu de changer d’un coup, même quand la page se redessine. De temps en temps, une petite vague traverse le texte. Rien ne bouge si le téléphone demande moins d’animations, et le vrai texte reste en dessous pour la lecture d’écran
- **5.11.2.1** · 2026-12-14 · « Ton cycle » ne dit plus « En retard d’une semaine » le lundi de la semaine 2. Tempo comparait ta force au plan de la fin de la semaine en cours, avant même que tu l’aies faite, et la semaine 1 ne sert qu’à caler les charges. Le plan se compare maintenant à la fin de la semaine dernière, et il faut une vraie semaine d’écart pour être en avance ou en retard
- **5.11.2** · 2026-12-13 · Bilans ne montre plus les semaines vides d’avant le cycle : la liste commence à la semaine du 7 décembre, la première du cycle
- **5.11.1** · 2026-12-13 · jamais deux fois la même séance le même jour. Même jour, même sport, même titre (deux « Haut A » le 14) : Tempo garde la bonne, celle qui a son programme ou ses charges, retire l’autre du Sheet et de l’agenda, et te le dit. La synchro de l’agenda ne recrée plus une séance qui existe déjà : un événement en double à la même heure est retiré de l’agenda, et deux envois qui se croisent ne créent plus deux événements. Deux séances différentes du même sport le même jour, c’est rare : Tempo demande en haut de la page (« Je garde les deux », « Seulement Bas A »…) et ne redemande plus une fois que tu as répondu. Cycle muscu › Bilans devient ton infographie du dimanche, à l’identique de celle de /muscle : la grande carte noire au logo chromé avec la semaine, puis ton cycle, ton bilan (ce qui marche, ce qui coince), tes engagements, ta trajectoire vers la photo 2, tes séances, ta force, tes priorités, ton ressenti, ton corps, tes midis, tes nuits, « Pour performer », le levier n°1, la semaine prochaine et sur quoi le coach se base. Tempo la lit directement dans l’archive de tes bilans (durdos.github.io/bilans) et la garde pour l’afficher hors ligne ; pour une semaine qui n’y est pas, il la reconstruit avec ses chiffres et le mot du coach. Une séance muscu sans programme (celle qui venait de l’agenda) garde sa photo « Au programme » choisie sur son titre, au lieu de l’ancienne carte « Tempo te propose ». Dans le planning du mois, le mois passe en gras et l’année en fin (« **Décembre** 2026. »)
- **5.11.0.1** · 2026-12-13 · « Envoyer au Sheet » marche du premier coup. Pendant l’envoi, le bouton restait actif dès que l’écran se rafraîchissait : on retouchait, et tout repartait de zéro en se battant avec le premier envoi. Maintenant le bouton reste occupé jusqu’au bout et dit où il en est (« séance 2/4 », « cycle », « bilan »). Si le serveur Google cale, Tempo réessaie tout seul deux fois ; s’il cale encore, « Reprendre l’envoi » repart d’où ça s’est arrêté, sans renvoyer ce qui est déjà parti. Tempo ne relit plus tout le Sheet après chaque séance enregistrée, une seule fois à la fin, et un enregistrement passe devant les lectures en attente. Pareil pour les pesées, les mensurations, les midis, la fin de séance et l’éditeur
- **5.11.0** · 2026-12-12 · le bilan du dimanche ne se perd plus. Dès que le lien de /muscle s’ouvre, Tempo enregistre le bilan dans ton Sheet, même si tu ne planifies pas les séances, et un lien qui ne porte que le bilan est accepté. Dans Cycle muscu › Bilans, chaque semaine montre en plus le levier n°1, tes engagements tenus ou pas avec leur chiffre, les chiffres du bilan et un bouton vers l’infographie complète
- **5.10.16.1** · 2026-12-11 · sur iPhone, la photo de la fiche séance ne se fait plus couper par l’heure et la batterie : elle commence sous la barre d’état, la bande du haut est remplie par la même photo floutée, et la photo est plus haute pour garder le sportif en entier
- **5.10.16** · 2026-12-11 · sur les cartes de la fiche séance, les reps et la charge passent en gros chiffres, en colonnes à droite de chaque mouvement (« 8-10 par jambe », « 50 kg »). Sans charge prévue, Tempo reprend ta charge de la dernière fois (« kg visés ») ; sinon un tiret dit qu’elle est à choisir. Un superset s’annonce en vert dans le titre du bloc (Superset, Tri-set ou Circuit), en plus du trait qui relie les photos (avant 5.28.1)
- **5.10.15** · 2026-12-11 · la fiche séance réinventée en cartes. Chaque bloc est une carte blanche sur fond gris : son nom, sa consigne, le repos en pastille. Chaque mouvement a sa photo (celles du mode séance), sa consigne et sa charge en chiffres fins ; les mouvements enchaînés sont reliés par un trait vert. L’échauffement se replie en une ligne avec ses photos en rond, et les WOD chronométrés (AMRAP, EMOM, For time) passent en carte sombre avec leur score (avant 5.28.0)
- **5.10.14** · 2026-12-11 · la fiche séance remise au propre, comme Au programme : les mouvements numérotés 01, 02…, le nom puis la consigne en gris, la charge à droite en chiffres fins, les blocs titrés comme les cartes, l’échauffement plus discret, plus d’icône « i » sur chaque ligne. Une séance prévue montre ses mouvements, ses blocs et sa charge la plus lourde au lieu de tirets, et le bas de la fiche tient sur une ligne (Refaire et Agenda passent en icônes). Dans Séances, les séances à venir passent en haut, dans l’ordre des dates, puis le journal de la plus récente à la plus ancienne. L’accueil bouge : les cartes entrent l’une après l’autre quand elles arrivent à l’écran, les courbes se dessinent de gauche à droite, les barres montent, les chiffres défilent jusqu’à leur valeur, les points de la semaine apparaissent un par un, les photos respirent avec un zoom très lent, et une carte qu’on peut ouvrir se soulève au survol. Rien ne bouge si le téléphone demande moins d’animations (avant 5.27.0)
- **5.10.13.1** · 2026-12-11 · Dernière séance garde ses barres en chrome sur sa photo sombre, la dernière séance en chrome clair, comme avant (avant 5.26.2.1)
- **5.10.13** · 2026-12-11 · plus aucun graphique en noir. Chaque graphique prend la couleur de son verdict, la même que sa pastille : vert quand ça progresse ou que ça tient, rouge quand ça baisse. Le dégradé va de gauche à droite, du passé en clair à aujourd’hui en plein, pour les courbes comme pour les barres (plus aucune barre dégradée de haut en bas). Passent au vert ou au rouge : Volume par semaine, Dernière séance, la jauge Ta semaine, la forme du jour, les nuits et l’anneau de qualité, Ton midi, les protéines et calories, les sensations, la charge, la semaine prochaine, les séries par muscle, les records par charge, la carte des muscles et les blocs du cycle. Les repères (objectif, plan, aujourd’hui) passent en gris. Les cartes de Sommeil et du bilan suivent leur pastille, et les lignes de Séries par muscle perdent leur cadre (avant 5.26.2)
- **5.10.12** · 2026-12-11 · une seule grammaire pour tous les graphiques : trait noir lissé de 2 px, aire légère, un seul point sur la dernière valeur, la cible en pointillé, des valeurs rondes sur les axes, des barres grises, vertes à la cible, noire pour celle qu'on regarde ; la couleur du verdict reste dans les pastilles. Et la passe sur toutes les pages : titres fins puis gras, plus de vignettes d'icônes ni d'aplats gris, une seule pastille, les variations en pastille dans les cartes, les chiffres fins partout, les tableaux sans barre noire (avant 5.26.1)
- **5.10.11** · 2026-12-11 · la plateforme Tempo appliquée partout : la fiche séance s'ouvre sur la photo, comme Au programme, avec les chiffres fins sans cases et les listes à filets ; la fiche exercice se ferme par la croix en haut à droite, qui ramène à la séance sans faire sauter la fenêtre ; plus de vignettes d'icônes dans les en-têtes de toutes les pages ; les barres de charge en gris, la journée choisie en noir (avant 5.26.0)
- **5.10.10** · 2026-12-11 · Cette semaine passe en carte claire, comme Ton midi : points verts pour les séances faites, cerclés pour les prévues, rouges pour les zappées. Dernière séance garde sa photo en sombre (avant 5.25.0)
- **5.10.9** · 2026-12-11 · retour à deux blocs : Dernière séance reprend sa carte avec sa photo, Cette semaine reste à côté, en noir (avant 5.24.2)
- **5.10.8** · 2026-12-10 · Dernière séance et Cette semaine ne font plus qu’un bloc, comme Au programme : la photo de la dernière séance couvre tout le bloc sur ordinateur, avec un voile pour lire les deux moitiés, séparées par un filet. Sur iPhone, les deux parties s’empilent dans le même bloc (avant 5.24.1)
- **5.10.7** · 2026-12-10 · l’accueil parle une seule langue, celle du hero, d’Au programme, de Ton année et de Ton corps. Les en-têtes de cartes perdent leur icône carrée : un libellé gris, puis le titre. Les petites stats n’ont plus de cases grises, les pastilles n’ont plus qu’un style, les courbes de Tes chiffres sont plus légères et Force a sa ligne de base. Cette semaine passe en scène sombre à côté de Dernière séance, avec les jours en points comme Ton année (vert fait, cerclé prévu, anneau blanc aujourd’hui), et sa flèche rejoint l’en-tête (avant 5.24.0)
- **5.10.6** · 2026-12-10 · Ton midi, sur l’accueil, parle comme Ta nuit et Ta balance : le plat en grand, ses protéines en pastille verte (rouge sous la cible) avec les calories, les barres des derniers midis face à ta cible (le midi du jour marqué, les prochains en pointillés), puis trois chiffres : calories, moyenne sur 4 semaines, midis mangés cette semaine. Le double anneau et les ronds de la semaine s’en vont (avant 5.23.0)
- **5.10.5.1** · 2026-12-09 · la fin du bloc 4 et du graphique s’arrête au 1er juin, jour de la photo 2, et plus au dimanche 6 juin (avant 5.22.5.1)
- **5.10.5** · 2026-12-09 · un seul cycle jusqu’à la photo 2. Le cycle muscu passe de 17 à 26 semaines, du 9 décembre au mardi 1er juin, en 4 blocs : bases et volume, force et intensité, volume et hypertrophie, définition. Semaines allégées : 7, 13 et 19, et la semaine 26 pour les tests et la photo 2. Tempo réécrit le cycle dans le Sheet à la première ouverture. La frise des semaines passe sur deux lignes, et le premier du mois s’écrit « 1er » (avant 5.22.5)
- **5.10.4** · 2026-12-09 · une seule police partout. Les petits libellés en police à chasse fixe (Protéines, Calories, les séries et les repos d’Au programme, les dates sous les graphiques, les chiffres du pied de page…) passent en Geist, la police de la date en haut de l’accueil. Les chiffres gardent la même largeur, pour rester alignés en colonne, et l’app ne charge plus la Geist Mono (avant 5.22.4)
- **5.10.3** · 2026-12-09 · Au programme : le sportif est vraiment au milieu de la moitié gauche, sur tous les écrans d’ordinateur. Les photos élargies changent de nom, pour que l’app ne ressorte plus l’ancienne copie qu’elle gardait, et la carte ne devient jamais plus large que 1,6 fois sa hauteur, pour qu’il reste toujours assez de photo à gauche du sportif (avant 5.22.3)
- **5.10.2** · 2026-12-09 · Au programme : sur ordinateur, le sportif est centré dans la moitié gauche de la carte, quelle que soit la taille de l’écran. Le foot, le CrossFit et la randonnée s’affichent aussi en « Au programme, Foot. », avec leurs conseils posés à plat sur la photo (avant 5.22.2)
- **5.10.1** · 2026-12-09 · Au programme : sur ordinateur, le sportif est toujours à gauche et le texte à droite. Randonnée et Fessiers passent dans ce sens, le sportif d’Abdos se décale un peu plus à gauche (avant 5.22.1)
- **5.10.0** · 2026-12-09 · retours de la première séance. La molette des charges a des boutons −5, −2,5, +2,5 et +5, un champ pour taper la charge (46,25 compris) et des crans plus serrés. Chaque série garde sa charge : les pastilles montrent 8 kg, 10 kg… et, pendant le repos, « Changer la charge de la série 2 » règle la suivante. Le repos part 15 s plus court (1:45 pour 2:00), le temps de finir la série et de reprendre le téléphone, et le journal des repos les compte. À la fin d’un AMRAP, Tempo demande le nombre de tours, les reps en plus et si c’était facile, dur ou à l’échec : le score va dans la séance et le ressenti dans les notes que lit le coach. L’accueil garde deux blocs en haut : la séance du jour reste telle quelle, avec son logo, et Au programme prend toute la place laissée par la carte du coach, qui s’en va. La photo y passe en grand. Sur ordinateur, elle est élargie pour poser le sportif d’un côté et écrire le titre et la liste de l’autre, en blanc, directement sur la photo, avec un léger dégradé noir pour les lire. Sur iPhone, la photo reste en hauteur avec la liste dessous, sur la photo (avant 5.22.0)
- **5.9.1** · 2026-12-08 · supprimer ne fait plus attendre : les séances disparaissent tout de suite de l’écran, le Sheet et l’agenda suivent en arrière-plan, l’agenda en même temps que le Sheet. Si une suppression échoue, la séance revient et un message le dit (avant 5.21.2)
- **5.9.0.1** · 2026-12-08 · le glissé vers la droite marche au doigt sur iPhone : il passe par les évènements tactiles, bloque le défilement seulement quand tu glisses à l’horizontale, et se referme quand tu fais défiler la page (avant 5.21.1)
- **5.9.0** · 2026-12-08 · trier le planning. « Sélectionner » coche plusieurs séances (semaine ou mois) et les supprime d’un coup, après confirmation. Un bloc de la semaine glissé vers la droite montre Supprimer. Une séance supprimée retire aussi son événement de l’agenda, et la synchro ne la recrée plus. La synchro ne crée plus de doublon quand le club et Tempo ont chacun un événement à la même heure, et n’empile plus « Muscu · Muscu · » dans les titres (avant 5.21.0)
- **5.8.8** · 2026-12-08 · trois sports de plus en couleur : CrossFit en jaune, foot en magenta, randonnée en rose (une séance de marche dont le titre parle de rando). La carte prend aussi la photo quand la séance n’a pas d’exercices détaillés, comme un match. La marche simple garde sa photo noire en attendant la sienne (avant 5.20.2)
- **5.8.7** · 2026-12-08 · sept photos couleur, une par groupe musculaire : épaules en bleu, jambes en rouge, fessiers en or, dos en vert, pecs en violet, bras en orange, abdos en cyan. Sur une séance muscu, « Au programme » prend la photo du groupe de l’exercice principal et l’annonce sur le ciel (« Au programme, Jambes. »). Les autres sports gardent leurs photos noires (avant 5.20.1)
- **5.8.6** · 2026-12-08 · première photo couleur : sur une séance Haut du cycle, la carte « Au programme » devient une photo en pleine carte, prise sous un ciel bleu qui donne toute la couleur, avec « Au programme » posé sur le ciel. Les autres séances gardent leurs photos noires (avant 5.20.0)
- **5.8.5** · 2026-12-08 · l’objectif de sommeil passe à 7 h, mesurées par ta montre : elle ne compte que le temps vraiment endormi, réveils déduits, donc 7 h mesurées, c’est environ 8 h au lit. Toutes les barres, les « 7 h ou plus » et le conseil du coach suivent (avant 5.19.6)
- **5.8.4** · 2026-12-07 · en séance, la consigne du coach sous chaque exercice ressort mieux (l’étincelle du coach). Tractions et dips : tu choisis Sans aide, Élastique ou Contrepoids, et au contrepoids tu renseignes le poids de l’aide. L’aide est gardée en kg négatifs (−15 kg = 15 kg d’aide), pour que moins d’aide compte comme un progrès dans tes records, et la séance suivante reprend ton aide de la dernière fois (avant 5.19.5)
- **5.8.3** · 2026-12-07 · tes séances arrivent en violet dans Google Agenda, plus en rouge. Celles déjà prévues repassent en violet toutes seules, à la prochaine ouverture de Tempo (avant 5.19.4)
- **5.8.2** · 2026-12-07 · le cycle démarre le mercredi 9 décembre. La semaine 1 devient une semaine de démarrage (mercredi à dimanche) : le cycle 1 fait 17 semaines et finit toujours le dimanche 4 avril, bloc 1 de S1 à S7, bloc 2 de S8 à S13, bloc 3 de S14 à S17, semaines allégées S7 et S13. Ta photo 2 passe au mardi 1er juin (avant 5.19.3)
- **5.8.1** · 2026-12-06 · le gras au bon endroit : un mot fort, le reste en fin. « Bonsoir Lucas. », « Ta progression. », et pour une séance, ce que c’est en gras et le détail en fin (« Skill gym + AMRAP 14 », « CrossFit » au-dessus de « 1 h. »). Plus jamais « Entraînement » dans un titre de séance : « Entrainement Crossfit » devient « CrossFit », partout, agenda compris (le foot le garde, pour ne pas le confondre avec un match). La date et les petites phrases de détail passent dans la police de l’app, en normal. Dans le footer, le gros « Tempo » ne passe plus sur « Le détail » quand la fenêtre est plus étroite (avant 5.19.2)
- **5.8.0** · 2026-12-06 · la notification de fin de repos : pendant un repos, « Me prévenir à la fin du repos » branche ton iPhone une fois (une notification d’essai part tout de suite). Ensuite, si tu verrouilles le téléphone ou passes sur une autre app pendant un repos, Tempo prévient son relais et la notification arrive pile à la fin, avec la série qui suit. Tu reviens dans Tempo avant : elle est annulée. Retouche la cloche pour couper (avant 5.19.1)
- **5.7.0** · 2026-12-06 · le repos ne s’arrête plus à zéro : le chiffre passe en ambre et compte le temps en trop (+0:40), et ta moyenne de repos réelle contre la prévue s’ajoute à la note de séance que lit /muscle. Tes records par charge : pendant la séance, une ligne sous le nom te dit ton record de reps à la charge du jour et ce que tu avais fait la dernière fois ; dans la fiche du mouvement, l’échelle de tes records charge par charge. Une note perso par exercice (réglage de machine, rappel de technique) avec le crayon à côté du nom, qui revient à chaque séance et dans la fiche. Page Cycle : un bilan avec ton cycle jour par jour (faite, pas faite, prévue, autre sport, repos ; touche un jour pour le détail) et un tableau bloc par bloc, séances et séries faites sur prévues, tonnage, sensation, records, comparé au bloc d’avant et au cycle d’avant. Tes objectifs ont maintenant une date estimée, calculée sur ta tendance depuis le départ du cycle (avant 5.19.0)
- **5.6.13.2** · 2026-12-04 · l’icône de l’onglet change de nom de fichier : les navigateurs qui gardaient l’ancien logo en mémoire prennent enfin le cycle (avant 5.18.2.1)
- **5.6.13.1** · 2026-12-03 · le cycle en 3D (Séance du jour, pied de page) n’a plus l’air pixelisé : ses bords arrondis sont lissés et il est dessiné à la pleine finesse de l’écran (avant 5.18.2)
- **5.6.13** · 2026-12-03 · Séance du jour : le cycle plus gros, qui déborde de la carte, sous le même angle que sur la planche du logo ; le pied de page prend la même scène, le cycle en gros plan à droite, avec le logo à plat en blanc, plus grand que le mot, et « Tempo » en gras comme sur la planche ; l’icône de l’onglet devient celle de l’app (avant 5.18.1)
- **5.6.12** · 2026-12-03 · nouveau logo, « Le cycle » : quatre quarts d’anneau en chrome, les quatre blocs de ton cycle. Il remplace l’éclair partout (icône de l’app sur l’iPhone, onglet, barre de gauche, en-tête, pied de page). La carte « Séance du jour » reprend l’image de Tempo : le cycle en gros plan derrière, en chrome, à moitié caché par les bords, qui tourne très lentement, avec du grain. Les objets 3D des autres pages sont refaits à partir des pièces du cycle, en chrome, laque noire et céramique : les pièces posées (Ton corps), le cycle éclaté (Alimentation), le double cycle (le coach et le pied de page), le demi-cycle en croissant (Sommeil) (avant 5.18.0)
- **5.6.11** · 2026-12-03 · 45 nouvelles photos, étalonnées comme les 31 d’avant (76 en tout) : une photo par mouvement pour le hip thrust, la presse, le leg curl et le leg extension, les mollets, les dips, les pompes, le tirage vertical, les élévations latérales, l’oiseau, le face pull, l’écarté, le développé incliné et prise serrée, le curl incliné et concentré, la barre au front, le goblet squat, les fentes bulgares, les haussements ; et une 2e ou 3e photo pour le squat, le soulevé de terre, le couché, le militaire, le rowing, les tractions, les fentes, le gainage, les curls, l’échauffement, les finishers et le retour au calme, choisie selon le jour (avant 5.17.0)
- **5.6.10** · 2026-12-03 · la salle commence le lundi 14 décembre : l’aperçu du cycle, le compte à rebours et les semaines se calent sur ce lundi (plus sur janvier), en attendant le premier /muscle du dimanche 13 (avant 5.16.5)
- **5.6.9** · 2026-12-03 · superset : toucher l’exercice qui n’est pas en cours passe dessus, sur place ; la fiche s’ouvre seulement avec le i (avant 5.16.4)
- **5.6.8** · 2026-12-03 · séance : un badge « Un bras à la fois », « Une jambe à la fois » ou « En alterné » quand l’exercice le demande (lu dans le nom, la quantité ou la note du coach), « par bras » à côté des reps (en alterné : « 6 par bras » pour 12 reps), et « par haltère » sous la charge quand tu tiens deux haltères. La molette et le repos le disent aussi (avant 5.16.3)
- **5.6.7.2** · 2026-12-02 · séance : toucher une bille (1, 2, 3, 4) change de série sur place, sans le fondu qui donnait l’impression de recharger la page (avant 5.16.2.2)
- **5.6.7.1** · 2026-12-02 · séance : la barre du haut (réduire, Exos, chrono, Terminer) descend un peu et ne colle plus à l’heure et à l’encoche de l’iPhone (avant 5.16.2.1)
- **5.6.7** · 2026-12-02 · séance : un « − » à côté du « + » retire la dernière série pas encore faite (et si tout le reste est fait, le bloc suivant arrive) ; le bouton « Exos » en haut montre tous les exercices de la séance pour passer à un autre bloc quand une machine est prise, tu reviens au premier ensuite ; un appui long ne sélectionne plus les chiffres (avant 5.16.2)
- **5.6.6** · 2026-12-02 · séance : ta forme du jour se valide toute seule quand tout est rempli, même fatigué avec une raison (plus besoin de « C’est noté ») ; à l’échauffement, toucher un exercice le coche, et le i à droite ouvre la fiche, maintenant avec ses photos en couleur ; fin de séance : les chiffres des notes passent en gras, comme la charge pendant la séance (avant 5.16.1)
- **5.6.5** · 2026-12-02 · le mode séance refait, dans la DA de la fin de séance, sur un graphite moins noir : la photo du bloc en haut qui descend jusqu’au contenu, une série à la fois avec la charge en grand et les reps dessous (touche-les pour les changer à la molette), des coches fines qui passent au vert chromé, et des billes pour reprendre une série. Le repos en grand, avec pause, +15 s et « Go » à la fin ; ta dernière série (échec, 1 ou 2 en réserve) se note pendant le repos. Le superset a son badge et ses deux exercices reliés par un trait. Quand toutes les séries d’un bloc sont cochées, le bloc suivant arrive tout seul avec son repos, l’échauffement aussi. Ta forme du jour en arrivant, la fiche du mouvement en sombre, et « Toute la séance » en liste avec ses photos et ses coches (avant 5.16.0)
- **5.6.4** · 2026-12-02 · fin de séance : la photo descend sous la barre du haut et se voit presque en entier, sans zoom ; la barre du haut (retour, séance test, durée) descend un peu et devient nette, sans effet flou derrière (avant 5.15.2)
- **5.6.3** · 2026-12-02 · fin de séance, le haut retravaillé : la photo moins zoomée, un voile plus franc derrière la barre du haut pour bien lire tes notes, des boutons plus discrets, et la zone de l’heure de l’iPhone passe en noir au lieu d’une bande grise, aussi pendant la récompense (avant 5.15.1)
- **5.6.2** · 2026-12-02 · la fin de séance refaite : en plein écran sur la photo de ta séance. Une note à la fois, au pouce : les chiffres défilent comme une molette, celui du milieu grandit en chromé et devient ta note, la photo s’éclaire de 1 à 10 en suivant ton pouce, et la note suivante arrive toute seule. Tes quatre notes s’alignent, tu touches celle à changer, tu ajoutes une remarque si tu veux, puis tu glisses jusqu’au bout pour enregistrer : la barre passe au vert chromé de Tempo et la récompense prend le relais. La durée se corrige en haut à droite (avant 5.15.0)
- **5.6.1.1** · 2026-12-02 · fin de séance : toucher une des quatre notes ne fait plus remonter la fenêtre en haut ni clignoter le fond. La note s’allume sur place et tu enchaînes les suivantes sans rien chercher (avant 5.14.1.1)
- **5.6.1** · 2026-12-02 · sommeil : quand la nuit de ce matin manque, la page Sommeil explique pourquoi (intervals.icu ne va la chercher chez Suunto que trois fois par jour, ou quand tu ouvres son site) et propose d’ouvrir intervals.icu en un tap. Quand tu reviens, Tempo guette ta nuit pendant 4 minutes et te dit dès qu’elle est arrivée. Fini le « C’est à jour » trompeur quand la nuit manquait (avant 5.14.1)
- **5.6.0** · 2026-12-01 · la récompense de fin de séance : dès qu’une séance faite est enregistrée (mode séance, Valider, /sport ou à la main), un récap animé en trois écrans. Tes photos qui tombent en pile avec le check vert, le titre en chrome vert et « Yes. » ; tes chiffres qui montent (durée, tonnage ou charge, calories, sensation) comparés à la dernière du même genre ; ta semaine en billes, l’objectif et tes records. Passer pour fermer, le simulateur la montre aussi (avant 5.14.0)
- **5.5.9** · 2026-12-01 · photos nettoyées : le bruit des fonds sombres retiré (c’est lui qui faisait l’effet pixélisé sur les écrans OLED), un léger renfort de netteté et une compression encore plus douce. Tempo les retélécharge une fois (avant 5.13.3)
- **5.5.8** · 2026-12-01 · photos plus nettes : les 31 photos réexportées depuis les originaux, en plus grand (1536 px) et moins compressées, pour qu’il n’y ait plus de pavés dans les zones sombres. Tempo les retélécharge une fois (avant 5.13.2)
- **5.5.7** · 2026-12-01 · le coach de l’accueil répartit ses conseils sur toute la hauteur de sa carte : plus de vide en bas, aligné avec la séance du jour (avant 5.13.1)
- **5.5.6** · 2026-12-01 · la page Cycle refaite : départ le premier samedi de janvier (compte à rebours, dates et semaines recalés), plus de biceps dans la carte du cycle (elle garde sa photo), ton corps avec la photo de dos (et ton muscle, ton gras, ton poids), les blocs en cartes noires avec leur photo, leur grand numéro, leurs titres alignés et leurs semaines. Sur l’accueil, la balance se remplit (la courbe de ton poids, ton muscle, ton gras, tes pesées) et le coach prend un grand nœud chromé, discret, en fond. Règle gardée partout : jamais une photo et un objet chromé dans la même carte (avant 5.13.0)
- **5.5.5** · 2026-12-01 · ton année refaite : sur fond noir, douze petits calendriers de points (vert mieux, gris plus légère, rouge moins bien, blanc record), quatre grands chiffres, l’année au choix et le détail du mois touché. La dernière séance sur fond noir avec la photo de son mouvement ou de son sport, et le coach qui remplit sa place libre avec les galets chromés au lieu de la laisser vide (avant 5.12.0)
- **5.5.4** · 2026-12-01 · ton année et ton corps sur l’accueil, sur une ligne avant ta progression : l’année avec son tableau mois par mois (la page Ton année disparaît, son adresse mène à l’accueil), ton corps avec la courbe de ton V. Le pied de page sur toutes les pages (avant 5.11.0)
- **5.5.3** · 2026-12-01 · une photo sur l’accueil : la carte à côté de ta séance du jour s’ouvre sur la photo de son mouvement principal, ou de son sport (anneaux pour le CrossFit et l’Hyrox, montagne pour la marche, rue de nuit pour le run, ballon pour le foot) (avant 5.10.0)
- **5.5.2** · 2026-12-01 · ton corps sur une photo : la carte des mensurations passe en noir, la silhouette devient une photo de dos, tes cinq mesures autour avec leur point (avant 5.9.0)
- **5.5.1** · 2026-12-01 · les photos : le bloc en cours du mode séance prend la photo de son mouvement ou de son type de bloc, la fin de séance a la sienne (et celle du record quand tu en bats un), et le cycle montre la photo de son bloc ou de la semaine allégée. 26 photos étalonnées pareil, gardées hors connexion (avant 5.8.0)
- **5.5.0.1** · 2026-11-30 · la revue complète : les puces choisies et le jour J de nouveau lisibles (blanc sur blanc), plus aucun reste d’orange, de bleu ou de violet (tuiles, légendes, barres), le bouton Mangé visible dans la carte noire, un seul point après « déc. », plus de tirets demi-cadratins, la cible des midis lisible devant les barres, des titres qui ne se coupent plus (avant 5.7.1)
- **5.5.0** · 2026-11-30 · en arrivant, ta fatigue plutôt que ton sommeil (et pourquoi : grosse journée, malade, stress…), quatre notes en fin de séance (sensation, plaisir, difficulté, fatigue), et le coach de l’accueil qui les lit comme /muscle (avant 5.7.0)
- **5.4.3** · 2026-11-30 · la boucle sans fin, nouvelle forme et nouveau logo de Tempo : un anneau plein qui tourne sur lui-même, sur l’accueil, l’icône et la favicon (avant 5.6.0)
- **5.4.2.2** · 2026-11-30 · plus d’écran noir au chargement sur ordinateur (la police ne bloque plus le premier affichage, la page s’annonce claire au navigateur) et la nouvelle version arrive tout de suite, sans vieille copie (132, puis 5.5.2.2)
- **5.4.2.1** · 2026-11-30 · plus d’écran noir au lancement sur iPhone : couleur de démarrage blanche, ton thème appliqué dès la première image (mis en ligne avec la 5.5.2) (avant 5.5.2.1)
- **5.4.2** · 2026-11-30 · la numérotation passe en chiffres : refonte, nouveauté, retouche, correctif (131, puis 5.5.2)
- **5.4.1** · 2026-11-30 · changer de jour depuis la carte Ton midi de l'accueil (130, puis 5.5.1)
- **5.4.0** · 2026-11-30 · changer un midi de jour dans Alimentation (129, puis 5.5.0)
- **5.3.0** · 2026-11-29 · corriger ses mensurations et la durée d'une nuit à la main (128, puis 5.4.0)
- **5.2.1.2** · 2026-11-28 · l'en-tête de la séance sort de la bande floue d'iOS (127, puis 5.3.2)
- **5.2.1.1** · 2026-11-28 · bouton du bloc suivant court, titre de séance sorti du flou d'iOS (126, puis 5.3.1)
- **5.2.1** · 2026-11-28 · le mode séance repris pour le téléphone, la fiche de l'exercice en un geste (125, puis 5.3.0)
- **5.2.0** · 2026-11-28 · plaisir et fatigue sur 10 en fin de séance, simulateur de séance (124)
- **5.1.3** · 2026-11-28 · Corps et Alimentation en bloc noir, Ton midi rempli, le sommeil chromé (123)
- **5.1.2** · 2026-11-28 · la 3D tourne toujours, et ne suit que toi quand tu es dessus (122)
- **5.1.1** · 2026-11-28 · le chrome partout, la barre du téléphone (121)
- **5.1.0** · 2026-11-28 · le logo, la finition chromée, tes 10 dernières sensations (119)
- **5.0.1** · 2026-11-28 · la rangée du haut sur écran moyen, les jauges des midis (118)
- **5.0.0** · 2026-11-28 · la DA Lignes, partout (117)

## Tempo 4 · la DA papier

- **4.6.0** · 2026-11-27 · choisir la semaine des midis (116)
- **4.5.3** · 2026-11-26 · le geste retour revient en arrière (115)
- **4.5.2** · 2026-11-26 · la barre du téléphone (114)
- **4.5.1** · 2026-11-26 · chaque exercice s'ouvre (113)
- **4.5.0** · 2026-11-26 · la bibliothèque d'exercices (112)
- **4.4.0** · 2026-11-26 · la séance bloc par bloc (111)
- **4.3.1** · 2026-11-25 · plus de grain, le dégradé orange tout seul (110)
- **4.3.0** · 2026-11-25 · les séances du coach vont seules dans ton agenda perso, en rouge (109)
- **4.2.0** · 2026-11-25 · Tempo attend le serveur 52 (tableau de bord de l'objectif) (108)
- **4.1.0** · 2026-11-25 · la satiété du midi, de 1 à 10 (107)
- **4.0.2** · 2026-11-24 · la carte CrossFit et Hyrox comme celle de la muscu (106)
- **4.0.1** · 2026-11-24 · un seul grand titre sur l'accueil (105)
- **4.0.0** · 2026-11-24 · la DA papier sur tout Tempo (104)

## Tempo 3 · la première vraie direction artistique

- **3.9.5** · 2026-11-24 · pictos centrés dans Cette semaine (103)
- **3.9.4** · 2026-11-24 · agenda aligné, ta nuit sans vide (102)
- **3.9.3** · 2026-11-24 · le mode clair au niveau du sombre (101)
- **3.9.2** · 2026-11-24 · un accueil plus court, moins de cartes (100)
- **3.9.1** · 2026-11-24 · une seule couleur par écran (99)
- **3.9.0** · 2026-11-24 · ta nuit, ton midi et ta balance sur l'accueil (98)
- **3.8.1** · 2026-11-23 · une couleur par section (97)
- **3.8.0** · 2026-11-23 · le pont avec Claude, sans dépendre des liens (96)
- **3.7.0** · 2026-11-23 · un seul objectif, la photo 2, pour Tempo, /muscle et /recette (95)
- **3.6.0** · 2026-11-23 · Alimentation, tes midis suivis par /recette (94)
- **3.5.5** · 2026-11-23 · le sommeil se met à jour tout seul, sur toutes les pages (93)
- **3.5.4** · 2026-11-21 · la silhouette arrondie aussi sur l'accueil (92)
- **3.5.3** · 2026-11-21 · Corps en une seule page, toutes les mesures sur un graphique (91)
- **3.5.2** · 2026-11-21 · la page Corps en trois blocs, le corps au centre sur fond de nuit (90)
- **3.5.1** · 2026-11-21 · la page Corps façon scan (89)
- **3.5.0** · 2026-11-21 · la page Corps reprend la direction de l'accueil et du sommeil (88)
- **3.4.8** · 2026-11-21 · aimée et cuit sont deux réponses indépendantes (87)
- **3.4.7** · 2026-11-21 · plus d'air dans les gros chiffres du sommeil (86)
- **3.4.6** · 2026-11-21 · la carte de ta nuit en mode nuit (85)
- **3.4.5** · 2026-11-21 · sommeil, couleurs de tendance, barres en dégradé, période au choix (84)
- **3.4.4** · 2026-11-20 · médaillon du sport dans la carte de la prochaine séance (83)
- **3.4.3** · 2026-11-20 · le sommeil compte à partir du 20 novembre 2026 (82)
- **3.4.2** · 2026-11-20 · page Sommeil repensée, retrait des nuits fausses (81)
- **3.4.1** · 2026-11-20 · page Sommeil dédiée, ta nuit en détail (80)
- **3.4.0** · 2026-11-20 · page Sommeil dans Corps (79)
- **3.3.1** · 2026-11-19 · sommeil sans montre, on reprend les dernières nuits enregistrées (78)
- **3.3.0** · 2026-11-19 · ressenti en 4 cases, bilans du dimanche, sommeil via intervals.icu (77)
- **3.2.4** · 2026-11-19 · la prochaine séance et les conseils du coach en haut, liens vers les pages (76)
- **3.2.3** · 2026-11-19 · dernière séance sur 14 séances, Progression, Exercices, Corps et Calories dans la DA (75)
- **3.2.2** · 2026-11-19 · Cycle muscu et Séances dans la nouvelle DA, ton année en bonne, plus légère, moins bonne (74)
- **3.2.1** · 2026-11-19 · accueil plus parlant (73)
- **3.2.0** · 2026-11-19 · DA violet 60-30-10 sur toute l'app et nouvel accueil (72)
- **3.1.0** · 2026-11-19 · Toi contre le plan avant le cycle, accueil pleine largeur, responsive (71)
- **3.0.0** · 2026-11-19 · nouvelle DA Braise (orange, White et Dark Edition) et nouvel accueil (70)

## Tempo 2 · l'app installable sur le téléphone

- **2.15.0** · 2026-11-17 · mensurations, forme du jour et effort de la dernière série en mode séance (69)
- **2.14.1** · 2026-11-17 · qualité de la prise expliquée (grammes, couleurs des zones) (68)
- **2.14.0** · 2026-11-17 · menu en 6 pages avec onglets, Corps dans la barre du bas (67)
- **2.13.2** · 2026-11-16 · le mode muscu démarre avec le premier cycle envoyé par /muscle (plus de date fixe en février) (66)
- **2.13.1** · 2026-11-15 · une pesée ou un programme reçu n'est plus perdu avant l'enregistrement (65)
- **2.13.0** · 2026-11-14 · planning en vue mois (64)
- **2.12.3** · 2026-11-14 · le mode muscu reste actif après le cycle (63)
- **2.12.2** · 2026-11-14 · le mode muscu démarre le 1er février, même sans cycle envoyé (62)
- **2.12.1** · 2026-11-14 · graphique tonnage sans couleurs par type (61)
- **2.12.0** · 2026-11-14 · mode muscu (séances par type, tonnage, séries, Ton année par type) (60)
- **2.11.1** · 2026-11-14 · frise du cycle lisible sur téléphone, se dessiner sans régime (recomposition) (59)
- **2.11.0** · 2026-11-14 · cycle de 16 semaines, objectif se dessiner, le coach relance les séances ratées (58)
- **2.10.5** · 2026-11-14 · calories de la semaine et du mois cumulées jour après jour (57)
- **2.10.4** · 2026-11-14 · calories par séance, semaine ou mois (56)
- **2.10.3** · 2026-11-14 · calories de l'accueil par jour, semaine ou mois (55)
- **2.10.2** · 2026-11-14 · bandeau d'accueil aujourd'hui ou demain, calories par jour ou par semaine avec les séances (54)
- **2.10.1** · 2026-11-14 · demain dans le bandeau d'accueil, page Semaine pro dans le menu (53)
- **2.10.0** · 2026-11-14 · semaine prochaine, cycle muscu, progression par exercice, séries par muscle, mode séance (52)
- **2.9.1** · 2026-11-13 · logo vers l'accueil, adresses sans #, titres des cartes cliquables (51)
- **2.9.0** · 2026-11-13 · page Calories par jour, semaine ou mois, avec dates et comparaison à la période d'avant (50)
- **2.8.0** · 2026-11-13 · navigation complète par catégories (Entraînement, Progression, Corps), sports en sous-catégories, menu sur téléphone, pages Calories, Charge & forme, Records, Muscles, Sensations, Ton année et Claude (49)
- **2.7.4** · 2026-11-13 · graphique Calories avec axes, un point par séance et filtre par type de séance (48)
- **2.7.3** · 2026-11-13 · carte Calories en courbe cumulée du mois, comparée au mois dernier, jour par jour (47)
- **2.7.2** · 2026-11-13 · Calories à gauche (25 %), charges de travail à droite (75 %) (46)
- **2.7.1** · 2026-11-13 · carte Calories à côté des charges de travail (semaine en cours, 8 semaines cliquables) (45)
- **2.7.0** · 2026-11-13 · calories par séance (montre ou estimées), barres de charge cliquables (44)
- **2.6.3** · 2026-11-13 · suppression d'une séance en une seule requête, avec retour visible (43)
- **2.6.2** · 2026-11-13 · beaucoup moins de requêtes (lecture groupée, enregistrement en une fois), 2 à la fois, relances courtes (42)
- **2.6.1** · 2026-11-13 · séance gardée avant l'envoi, délai maximum de 45 s, message si le serveur est lent (41)
- **2.6.0** · 2026-11-13 · plus aucune séance /sport perdue, erreurs claires, test de connexion (40)
- **2.5.4** · 2026-11-13 · la couleur suit l'état (vert, jaune, rose), plus le sujet (39)
- **2.5.3** · 2026-11-13 · couleurs discrètes sur l'accueil (cadrans et cartes teintés) (38)
- **2.5.2** · 2026-11-13 · cadran Poids (kg et note sur 10) à la place de Forme (37)
- **2.5.1** · 2026-11-13 · accueil sur toute la largeur et plus compact, plus de page d'exemple au chargement (36)
- **2.5.0** · 2026-11-13 · cadrans et alertes refaits, mise à jour automatique de l'app (35)
- **2.4.5** · 2026-11-13 · accueil corrigé sur téléphone (34)
- **2.4.4** · 2026-11-13 · accueil en carte couleur avec trois cadrans, thème clair sans gris, contenu centré (33)
- **2.4.3** · 2026-11-13 · accueil en héros (forme du jour + séance) et tuiles de même taille (32)
- **2.4.2** · 2026-11-13 · accueil structuré, une seule couleur d'action, sans voile ni dégradés (31)
- **2.4.1** · 2026-11-13 · carte du jour premium, en-tête transparent, infos du jour (30)
- **2.4.0** · 2026-11-13 · un vrai accueil (bonjour, aujourd'hui, anneau de la semaine) (29)
- **2.3.1** · 2026-11-13 · charge sur 14 jours, jours d'entraînement seulement (28)
- **2.3.0** · 2026-11-12 · programmes muscu de /muscle, lien de lecture pour Claude (27)
- **2.2.0** · 2026-11-12 · page Corps en bento, point du coach, année mois par mois (26)
- **2.1.0** · 2026-11-12 · page Corps, pesées de la balance sur l'accueil (25)
- **2.0.1** · 2026-11-11 · indice sur iPhone quand l'app est ouverte dans Safari (24)
- **2.0.0** · 2026-11-11 · l'app installable (23)

## Tempo 1 · l'artefact dans Claude, avant l'app

- **1.x** · novembre 2026 · le tableau de bord des séances, publié comme artefact (anciennes versions 1 à 22)

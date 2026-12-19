'use strict';
const updateWordAid=(() => {
 const aides = {
"dossier-iles":{"simple":["Prépare A4 portrait et des marges de 2 cm.","Écris le titre et ton prénom sur la première page.","Place chaque île sur une nouvelle page avec un saut de page.","Vérifie quatre pages et garde le fichier."],"mots":[["Couverture","La première page, avec le titre et les informations de l’auteur."],["Saut de page","Une commande pour commencer la page suivante."]]},
"pages":{"simple":["Ouvre le dossier des îles.","Crée un en-tête à trois zones : prénom, Éducation numérique, titre.","Crée un pied de page : numéro de cours, date, numéro de page.","Insère le numéro automatique à droite et vérifie les quatre pages."],"mots":[["En-tête","La zone répétée en haut des pages."],["Pied de page","La zone répétée en bas des pages."],["Numéro automatique","Un numéro que Word calcule lui-même."]]},
"sommaire":{"simple":["Applique Titre 1 aux trois titres d’îles.","Ajoute une page de sommaire après la couverture.","Insère la table des matières automatique.","Modifie le dernier titre, puis actualise toute la table."],"mots":[["Style Titre 1","Un réglage qui indique un titre de chapitre."],["Table des matières","La liste des chapitres et de leurs pages."],["Actualiser","Mettre les informations à jour."]]},
"illustrer":{"simple":["Insère une photo par île.","Insère une légende automatique sous chaque photo.","Copie le crédit sous chaque légende.","Place les lignes Accès dans les notes de bas de page. Enlève les anciennes lignes.","Vérifie les trois notes et les trois figures."],"mots":[["Légende","Un texte numéroté qui décrit une image."],["Crédit","Le nom de l’auteur de la photo, la source et la licence."],["Note de bas de page","Une précision en bas de la page."]]},
"table-illustrations":{"simple":["Ajoute une page à la fin du dossier.","Insère une table des illustrations, avec l’étiquette Figure.","Modifie la dernière légende et actualise la table.","Actualise aussi le sommaire, puis relis le dossier."],"mots":[["Table des illustrations","La liste automatique des figures et de leurs pages."],["Étiquette","Le mot Figure que Word associe à la légende."]]},
"colonnes":{"simple":["Prépare le titre et le texte du récit.","Insère un saut de section continu avant le récit, puis un autre après.","Dans la section du récit, choisis les numéros de ligne Continus.","Vérifie que le titre, l’introduction et la question ne sont pas numérotés."],"mots":[["Saut de section","Une séparation entre deux parties qui peuvent avoir des réglages différents."],["Continu","Le texte reste sur la même page."],["Numéros de ligne","Des chiffres calculés par Word pour retrouver un passage."]]},
"bilingue":{"simple":["Écris le titre, Français et le nom de ta langue.","Isole le texte français par deux sauts de section continus.","Mets-le en deux colonnes et justifie-le.","Traduis le texte, puis mets la traduction en deux colonnes dans une autre section.","Vérifie que les titres restent sur toute la largeur."],"mots":[["Colonne","Une bande verticale de texte."],["Justifier","Aligner les lettres sur les deux bords du paragraphe."],["Traduire","Écrire le même sens dans une autre langue."]]},
"amitie":{"simple":["Prépare une page de garde.","Rédige trois chapitres et une conclusion. Sépare les chapitres avec des sauts de page.","Ajoute un en-tête, un pied de page et les numéros automatiques.","Crée le sommaire, puis ajoute trois images avec légendes et crédits.","Insère une note sur la source du texte.","Ajoute une table des illustrations à la fin. Actualise les deux tables."],"mots":[["Dossier","Un document organisé en plusieurs parties."],["Sommaire","La liste des parties et de leurs pages."],["Source","L’endroit d’où vient un texte ou une image."]]},

"mise-en-page":{"simple":["Choisis A4.","Règle les quatre marges à 2 cm.","Essaie Portrait puis Paysage. Garde Paysage.","Écris le titre centré et gras."],"mots":[["A4","Une feuille de 21 × 29,7 cm."],["Marge","L’espace blanc entre le texte et le bord de la feuille."],["Paysage","La page est plus large que haute."]]},
"tableau":{"simple":["Ajoute une ligne au-dessus. Fusionne ses cellules.","Centre les contenus.","Colorie la ligne des jours et les cases Atelier.","Ajoute les bordures et une légende."],"mots":[["Fusionner","Réunir plusieurs cellules en une seule."],["Trame de fond","La couleur derrière une cellule."],["Bordure","Un trait qui entoure les cases."]]},
"semaine":{"simple":["Prépare A4 paysage.","Crée un tableau de 8 colonnes et 5 lignes.","Complète les sept jours. Centre, colore et encadre.","Écris une phrase sur ta semaine."],"mots":[["Créneau","Une période, par exemple de 8 h à 10 h."],["Légende","Une phrase qui explique les couleurs."]]},
"carte":{"simple":["Crée une cellule de 8,4 × 5 cm.","Règle les marges dans la cellule.","Écris le nom, le service et le contact.","Ajoute un petit visuel et une phrase."],"mots":[["Cellule","Une case dans un tableau."],["Marge intérieure","L’espace entre le texte et les bords de la cellule."]]},
"neuf-cartes":{"simple":["Prépare A4 paysage, avec quatre marges de 2 cm.","Insère un tableau de trois colonnes et trois lignes.","Règle les dimensions et l’espacement des cellules.","Colle le contenu de la carte dans les neuf cases.","Vérifie la page dans l’aperçu avant impression."],"mots":[["Espacement","Le petit espace entre deux cartes."],["Aperçu","Ce que tu vois avant d’imprimer."]]},
"schema":{"simple":["Crée un rectangle pour le groupe.","Crée cinq rectangles pour les oiseaux.","Relie-les au premier rectangle.","Groupe les formes et écris une phrase."],"mots":[["Connecteur","Un trait qui relie deux formes."],["Grouper","Réunir des objets pour les déplacer ensemble."]]},
"region":{"simple":["Crée un nuage au centre.","Crée quatre ovales.","Remplis-les avec quatre vraies photos autorisées.","Ajoute quatre flèches et les légendes.","Groupe le schéma et note les sources."],"mots":[["Ellipse","Une forme ovale."],["Remplissage","L’image ou la couleur à l’intérieur d’une forme."],["Crédit","Le nom de l’auteur et la source de la photo."]]},
"image":{"simple":["Insère deux fois la photo.","Rogne la deuxième.","Supprime le fond de la deuxième image.","Réduis-la et place-la près d’un texte.","Écris Original et Image modifiée. Indique la source."],"mots":[["Rogner","Enlever une partie autour de la photo."],["Arrière-plan","Ce qui se trouve derrière le sujet."],["Habillage","La façon dont le texte se place autour de l’image."]]},
"magazine":{"simple":["Écris le titre.","Insère trois zones de texte, une question dans chaque zone.","Ajoute une vraie photo et un trait près d’une question.","Écris ton conseil en bas."],"mots":[["Zone de texte","Un cadre dans lequel tu peux écrire."],["Habillage","La place du texte autour d’une image."]]},
"graphique":{"simple":["Insère un histogramme en 2D.","Saisis trois catégories et leurs nombres.","Ajoute le titre et vérifie la lecture du graphique.","Écris quelle activité est la plus choisie."],"mots":[["Histogramme","Un graphique avec des barres verticales."],["Catégorie","Un nom placé sous une barre."]]},
"sondage":{"simple":["Insère un histogramme groupé.","Écris les thèmes et les nombres Oui et Non.","Ajoute le titre et garde la légende.","Écris les deux résultats principaux."],"mots":[["Série","Un groupe de valeurs : Oui ou Non."],["Légende","Les noms qui expliquent les deux couleurs."]]},
"graphique-personnel":{"simple":["Choisis un sujet et quatre nombres.","Choisis un graphique adapté.","Saisis les données, le titre et l’unité.","Écris deux observations.","Vérifie et enregistre."],"mots":[["Unité","Ce que mesure le nombre : minutes, personnes, etc."],["Interpréter","Expliquer ce que montrent les valeurs."]]},

  ruban:{"simple":["Ouvre Word. Écris le titre.","Observe trois onglets, deux groupes et deux commandes. Note leurs noms.","Écris le chemin du gras. Mets le titre en gras.","Choisis Arial et taille 12 dans ce document."],"mots":[["Ruban","La barre des outils en haut de Word."],["Onglet","Une partie du ruban."],["Groupe","Des commandes qui ont un rôle proche."],["Commande","Un outil sur lequel tu cliques."]]},
  invitation:{"simple":["Centre le titre et la date. Mets le titre en gras et en taille 20.","Justifie le grand paragraphe.","Aligne le lieu à gauche et le contact à droite."],"mots":[["Centrer","Placer le texte au milieu."],["Justifier","Aligner le texte sur les deux bords."],["Aligner","Placer le texte à gauche ou à droite."]]},
  interligne:{"simple":["Affiche les signes de paragraphe. Enlève la ligne vide entre les deux textes.","Mets le premier texte en interligne 1,15 et le second en 2.","Mets un espace de 12 points après le premier texte. Mets le titre en gras."],"mots":[["Interligne","L’espace entre deux lignes du même paragraphe."],["Espacement après","L’espace sous le paragraphe."],["¶","Une marque qui indique la fin d’un paragraphe."]]},
  inventaire:{"simple":["Trie les six outils de A à Z.","Choisis un symbole de puce pour les outils.","Numérote les trois phrases de rangement avec une parenthèse."],"mots":[["Trier","Mettre les mots dans l’ordre alphabétique."],["Croissant","De A à Z."],["Puce","Un symbole devant un élément de liste."]]},
  copie:{"simple":["Copie le premier texte avec Ctrl+C. Colle-le sous Version nettoyée avec Ctrl+V.","Sélectionne la copie. Efface ses anciennes mises en forme.","Mets la copie en Georgia, taille 12. Justifie le paragraphe."],"mots":[["Copier","Faire une copie sans enlever le texte d’origine."],["Coller","Insérer le texte copié."],["Effacer la mise en forme","Garder les mots, mais enlever leur apparence précédente."]]},
  securite:{"simple":["Centre le titre, mets-le en gras, taille 20.","Mets un fond bleu clair derrière tout le paragraphe Priorité.","Encadre ce paragraphe avec des bordures extérieures."],"mots":[["Trame de fond","Une couleur derrière tout le paragraphe."],["Bordure","Un trait qui encadre le paragraphe."],["Surligner","Colorer seulement le fond des mots."]]},
  affichage:{"simple":["Dans Affichage, affiche et masque la règle. Note son utilité.","Essaie le mode Web et reviens au mode Page.","Teste 120 %, puis 100 %. Note ce qui change."],"mots":[["Règle","Un repère gradué dans Word."],["Mode Page","Une présentation qui montre les limites des pages."],["Zoom","Un réglage qui agrandit ou réduit l’affichage."]]},
  plat:{"simple":["Choisis un plat et écris son titre.","Écris les ingrédients avec des puces et les étapes avec des numéros.","Insère une vraie photo. Si elle vient d’Internet, indique sa source.","Relis et enregistre ton fichier."],"mots":[["Ingrédient","Un aliment utilisé dans la recette."],["Quantité","Combien il en faut."],["Source","L’endroit d’où vient la photographie."]]},

  tarif: {"simple": ["Tape les lignes de prix. Appuie une fois sur Tab entre le produit et son prix. Ne tape pas la barre verticale.", "Choisis une tabulation décimale à 8 cm pour aligner les virgules.", "Ajoute un quatrième fruit et son prix. Utilise aussi la touche Tab."], "mots": [["Tabulation", "Un repère qui place le texte à un endroit précis."], ["Décimale", "Ici, la tabulation aligne les prix sur leur virgule."]]},
  formulaire: {"simple": ["Après « Matériel reçu », insère une case qui peut se cocher.", "Après « Date de début », ajoute un champ où l’on peut choisir la date.", "Après « Fonction », ajoute une liste déroulante. Propose deux fonctions inventées."], "mots": [["Champ", "Une zone à remplir ou à choisir."], ["Liste déroulante", "Une liste qui s’ouvre pour montrer les choix."]]},
  lettre: {"simple": ["Mets les coordonnées de l’expéditeur à gauche, celles du destinataire et le lieu et la date à droite. Utilise des coordonnées inventées.", "Mets l’objet en gras. Écris ensuite pourquoi tu écris et quand tu es disponible.", "Termine avec « Avec mes salutations distinguées. » et signe avec un nom inventé."], "mots": [["Objet", "Quelques mots qui annoncent le sujet de la lettre."], ["Disponibilités", "Les jours ou les heures où tu es libre."]]},
  atelier: {
   simple: [
    'Prépare ton document dans Word.',
    'Change le titre : choisis la police Georgia et mets le titre en gras.',
    'Ajoute un espace après le premier paragraphe.',
    'Ajoute des puces devant les trois éléments du matériel.'
   ],
   mots: [['Police', 'La forme des lettres.'], ['Gras', 'Des lettres plus épaisses.'], ['Puces', 'Des points devant les éléments d’une liste.']]
  },
  recette: {
   simple: [
    'Prépare la recette dans Word. Mets le titre en taille 24.',
    'Mets des puces devant les ingrédients. Mets des numéros devant les étapes.',
    'Mets le conseil en italique.',
    'Écris une quatrième étape : dis comment tu sers le plat.',
    'Insère la photo sous le titre. Réduis-la par un angle et centre-la.'
   ],
   mots: [['Taille de police', 'La grandeur des lettres.'], ['Italique', 'Des lettres penchées.'], ['Numérotation', 'Des nombres devant les étapes.'], ['Poignée d’angle', 'Un petit repère au coin de la photo pour changer sa taille.'], ['Centrer', 'Placer la photo au milieu de la page.']]
  },
  poste: {
   simple: [
    'Prépare la fiche dans Word. Mets les trois éléments du matériel en liste à puces.',
    'Numérote les étapes. Écris une quatrième étape pour dire quoi vérifier.',
    'Ajoute un espace après la dernière ligne du matériel, sans ajouter de ligne vide.',
    'Mets seulement les lettres de la phrase « Attention » en rouge.'
   ],
   mots: [['Espacement après', 'De la place sous le paragraphe.'], ['Couleur de police', 'La couleur des lettres, pas du fond.']]
  },
  saisie: {
   simple: [
    'Ouvre une page vide dans Word. Tape le texte avec le clavier.',
    'Laisse Word aller à la ligne tout seul. Appuie sur Entrée seulement pour commencer un autre paragraphe.',
    'Ajoute une petite note avec ta propre phrase.',
    'Mets le titre en 18, le récit en 13 et la note en 11.'
   ],
   mots: [['Paragraphe', 'Un bloc de texte.'], ['Taille de police', 'La grandeur des lettres. Le zoom ne change pas le document.']]
  },
  police: {
   simple: [
    'Prépare l’annonce dans Word. Mets son titre en gras et en bleu.',
    'Ajoute un espace après le premier paragraphe.',
    'Mets une couleur jaune derrière le jour, l’heure et le numéro de salle indiqués.',
    'Mets un trait sous le lieu d’inscription et deux traits sous la date limite.',
    'Ajoute une phrase : propose d’apporter un vélo, sans en faire une obligation.'
   ],
   mots: [['Couleur de police', 'La couleur des lettres.'], ['Surligner', 'Mettre une couleur derrière les mots.'], ['Souligner', 'Mettre un trait sous les mots.']]
  },
  horaire: {
   simple: [
    'Ouvre une page Word vide. Choisis le format paysage.',
    'Tape le titre. Mets-le en gras et en taille 18.',
    'Crée un tableau de 4 colonnes et 4 lignes. Tape le programme dans les cases.',
    'Ajoute une ligne. Écris 11 h–12 h. Mets un tiret lundi et mardi. Choisis une activité pour mercredi.',
    'Ajoute la colonne Jeudi à droite, puis complète les quatre créneaux.',
    'Sous le tableau, écris un rappel : que fait-on mercredi et à quelle heure ? Garde ton fichier pour l’activité suivante.'
   ],
   mots: [['Paysage','La page est plus large que haute.'],['Ligne','Une suite de cases de gauche à droite.'],['Colonne','Une suite de cases de haut en bas.'],['Créneau','Une période entre deux heures.']]
  },
  horaireSolo:{
   simple:[
    'Ouvre une page Word vide. Mets-la en paysage. Tape le titre en gras, taille 18.',
    'Crée le tableau. Mets les cinq jours de la semaine et le programme dans les cases.',
    'Ajoute la ligne 13 h–14 h. Écris Atelier lundi et jeudi. Écris Cours mardi et mercredi. Choisis une activité vendredi.',
    'Sous le tableau, écris un rappel pour le vendredi à 13 h.'
   ],
   mots:[['Paysage','La page est plus large que haute.'],['Créneau','Une période entre deux heures.'],['Rappel','Une phrase qui aide à ne pas oublier une information.']]
  },
  bilan6: {
   simple: [
    'Prépare le document Word. Tape les deux paragraphes du début.',
    'Mets le titre en Georgia, en gras et en taille 20. Ajoute un espace entre les deux paragraphes.',
    'Mets des puces devant les documents et des numéros devant les démarches. Écris une quatrième démarche.',
    'Surligne les deux durées de formation. Mets le conseil sur le stage en italique.',
    'Souligne le mode d’envoi avec un trait et la date limite avec deux traits. Mets le rappel en rouge et la note en taille 11.',
    'Centre le titre, règle l’interligne de l’introduction à 1,15 et encadre le rappel Attention.'
   ],
   mots: [['Démarche', 'Une action à faire.'], ['Date limite', 'Le dernier jour pour faire une action.'], ['Mode d’envoi', 'La façon d’envoyer un document.']]
  }
 };
 Object.assign(aides,{"tarif":{"simple":["Écris les produits et les prix. Appuie sur Tab entre les deux.","Choisis un taquet décimal à 8 cm.","Ajoute un article et un prix."],"mots":[["Taquet décimal","Un repère qui place les virgules les unes sous les autres."],["Tab","La touche qui avance jusqu’au prochain repère."]]},"formulaire":{"simple":["Écris le titre et les champs. Active Développeur si nécessaire.","Insère deux cases à cocher.","Ajoute un sélecteur de date.","Ajoute trois fonctions à une liste déroulante.","Enregistre le formulaire vide. Teste une copie."],"mots":[["Contrôle de contenu","Un champ que l’on peut remplir dans Word."],["Sélecteur de date","Un champ où choisir une date."],["Liste déroulante","Une liste d’options."]]},"anatomie-lettre":{"simple":["Prépare une page A4, Arial 11, marges 3 cm sur les côtés.","Place la date à droite, l’expéditeur à gauche et le destinataire à droite.","Mets l’objet en gras et repère l’appel.","Justifie les cinq paragraphes.","Place la signature à droite."],"mots":[["Expéditeur","La personne ou l’entreprise qui envoie la lettre."],["Destinataire","La personne ou l’entreprise qui reçoit la lettre."],["Objet","Un titre court qui résume le message."],["Appel","La formule qui ouvre la lettre."],["Salutations","La formule de politesse de fin."],["Annexe","Un document joint à la lettre."]]},"offre-solaria":{"simple":["Garde tous les mots du modèle.","Prépare la page et place les coordonnées, puis la date.","Mets l’objet en gras. Place Monsieur, avant le texte.","Justifie les quatre paragraphes d’origine.","Place la signature à droite. Vérifie la page."],"mots":[["Expéditeur","La personne ou l’entreprise qui envoie la lettre."],["Destinataire","La personne ou l’entreprise qui reçoit la lettre."],["Objet","Un titre court qui résume le message."],["Appel","La formule qui ouvre la lettre."],["Salutations","La formule de politesse de fin."],["Annexe","Un document joint à la lettre."]]},"excuse":{"simple":["Prépare la page et les coordonnées fictives.","Mets l’objet en gras et écris Madame,","Explique ton absence, demande à rattraper le cours et remercie.","Ajoute les salutations et la signature."],"mots":[["Expéditeur","La personne ou l’entreprise qui envoie la lettre."],["Destinataire","La personne ou l’entreprise qui reçoit la lettre."],["Objet","Un titre court qui résume le message."],["Appel","La formule qui ouvre la lettre."],["Salutations","La formule de politesse de fin."],["Annexe","Un document joint à la lettre."]]},"lettre":{"simple":["Prépare la page et les coordonnées fictives.","Écris l’objet et l’appel.","Explique ta motivation, demande une journée de stage, propose une date et remercie.","Ajoute les salutations, justifie le texte et signe."],"mots":[["Expéditeur","La personne ou l’entreprise qui envoie la lettre."],["Destinataire","La personne ou l’entreprise qui reçoit la lettre."],["Objet","Un titre court qui résume le message."],["Appel","La formule qui ouvre la lettre."],["Salutations","La formule de politesse de fin."],["Annexe","Un document joint à la lettre."]]},"reclamation":{"simple":["En binôme, choisissez chacun une situation.","Prépare la page et les coordonnées fictives.","Écris les faits, le problème, la demande et les remerciements.","Ajoute la salutation et la signature.","Enregistre et partage uniquement par le moyen autorisé en classe."],"mots":[["Expéditeur","La personne ou l’entreprise qui envoie la lettre."],["Destinataire","La personne ou l’entreprise qui reçoit la lettre."],["Objet","Un titre court qui résume le message."],["Appel","La formule qui ouvre la lettre."],["Salutations","La formule de politesse de fin."],["Annexe","Un document joint à la lettre."]]},"reponse":{"simple":["Échangez vos réclamations. Chacun répond comme entreprise.","Reprends les données du client fictif.","Reconnais le problème et propose une solution.","Relis, signe et enregistre en Word.","Exporte le même fichier en PDF."],"mots":[["Expéditeur","La personne ou l’entreprise qui envoie la lettre."],["Destinataire","La personne ou l’entreprise qui reçoit la lettre."],["Objet","Un titre court qui résume le message."],["Appel","La formule qui ouvre la lettre."],["Salutations","La formule de politesse de fin."],["Annexe","Un document joint à la lettre."]]}});
 Object.assign(aides,{candidature:{simple:['Prépare une page de CV et une page de lettre.','Enregistre les deux fichiers Word avec ton prénom et ton n° de cours.','Crée deux copies PDF et ouvre-les pour vérifier.','Prépare un courriel Outlook à l’adresse donnée par ton enseignant.','Joins les deux PDF comme copies. Relis et demande l’accord avant d’envoyer.'],mots:[['CV','Un document qui présente ton parcours.'],['PDF','Un format qui conserve la présentation du document.'],['Pièce jointe','Un fichier ajouté à un courriel.'],['Destinataire','La personne qui reçoit le message.'],['Brouillon','Un message qui n’a pas encore été envoyé.']]}});
 const captions={
"dossier-iles":"La couverture et les trois chapitres commencent sur des pages distinctes.",
"pages":"L’en-tête et le pied de page se répètent ; le numéro change automatiquement.",
"sommaire":"Les styles de titre permettent à Word de créer et d’actualiser le sommaire.",
"illustrer":"La légende reste près de la photo ; la note se trouve en bas de page.",
"table-illustrations":"Les trois figures et leurs numéros de page se retrouvent dans la table des illustrations.",
"colonnes":"Deux sauts de section continus isolent le passage dont les lignes sont numérotées.",
"bilingue":"Le titre conserve toute la largeur ; seul le texte est en deux colonnes.",
"amitie":"Un dossier complet : couverture, sommaire, chapitres illustrés et table des illustrations.",

"mise-en-page":"A4 paysage, avec des marges de 2 cm.",
"tableau":"Une ligne fusionnée, des cellules centrées et des bordures.",
"semaine":"Une colonne par jour, une ligne par créneau.",
"carte":"Dimensions d’une carte : 8,4 × 5 cm.",
"neuf-cartes":"Neuf cartes, sur une seule feuille A4 en paysage.",
"schema":"Cinq oiseaux sont reliés au même groupe.",
"region":"Quatre photographies remplissent les formes ovales.",
"image":"Une photo peut être rognée et son arrière-plan supprimé.",
"magazine":"Les zones de texte et la photo restent séparées.",
"graphique":"La barre la plus haute indique la plus grande valeur.",
"sondage":"Les deux séries Oui et Non se comparent côte à côte.",
"graphique-personnel":"Les catégories, les valeurs et l’unité doivent être cohérentes.",

  ruban:"Un chemin indique l’onglet, le groupe et la commande.",
  invitation:"Les quatre alignements se règlent dans le groupe Paragraphe.",
  interligne:"L’interligne règle les lignes ; l’espacement règle l’espace entre les paragraphes.",
  inventaire:"Le tri alphabétique ne modifie pas l’ordre des consignes à exécuter.",
  copie:"Effacer la mise en forme conserve les mots.",
  securite:"Une trame de fond colore le paragraphe ; une bordure l’encadre.",
  affichage:"Le zoom change seulement la taille à l’écran.",
  plat:"Une recette lisible a un titre, une photo, des ingrédients et des étapes.",

  atelier:'Un titre en gras et un espace entre les paragraphes.',
  recette:'Une photo centrée, des puces pour les ingrédients et des numéros pour les étapes.',
  poste:'La couleur rouge attire l’attention sur le rappel de sécurité.',
  saisie:'Trois tailles différentes : titre, texte et note.',
  police:'Surligner colore le fond. Souligner ajoute un trait. La couleur de police change les lettres.',
  bilan6:'Un même document peut combiner titre, puces, numéros et surlignage.',
  horaire:'En paysage, la page est plus large que haute.',
  horaireSolo:'En paysage, la page est plus large que haute.',
  tarif:'La tabulation décimale aligne les virgules, même si les prix n’ont pas la même longueur.',
  formulaire:'Une case à cocher, un champ de date et une liste de choix ne fonctionnent pas de la même manière.',
  lettre:'Expéditeur à gauche, destinataire à droite, objet en gras et signature à la fin.'
 };
 Object.assign(captions,{"tarif":"Les virgules sont alignées, même quand les montants ont des longueurs différentes.","formulaire":"Deux cases, une date et une liste peuvent se remplir.","anatomie-lettre":"Repère les blocs de coordonnées, l’objet, le texte et la signature.","offre-solaria":"Repère les blocs de coordonnées, l’objet, le texte et la signature.","excuse":"Repère les blocs de coordonnées, l’objet, le texte et la signature.","lettre":"Repère les blocs de coordonnées, l’objet, le texte et la signature.","reclamation":"Repère les blocs de coordonnées, l’objet, le texte et la signature.","reponse":"Repère les blocs de coordonnées, l’objet, le texte et la signature."});
 captions.candidature='Deux documents PDF sont joints au courriel. Garde aussi les deux Word.';
 let panel;
 function show(id){
 if(panel){panel.remove();panel=null;}
 if(!Object.hasOwn(aides,id))return;
 const reference=document.getElementById('resultat-attendu');
 if(!reference)return;
 const {simple,mots}=aides[id];
 const add=(parent,tag,text='',className='')=>{
  const e=document.createElement(tag);
  if(text)e.textContent=text;
  if(className)e.className=className;
  parent.append(e);
  return e;
 };
 const details=document.createElement('details');
 details.className='comprendre';
 add(details,'summary','Traduis la consigne dans ta langue');
 const body=add(details,'div','','comprendre-contenu');
 const translation=add(body,'div','','comprendre-traduction');
 const actions=add(translation,'div','','comprendre-actions');
 const copy=add(actions,'button','Copier l’aide','soft');copy.type='button';
 const group=add(actions,'div','','traduction-droite');
 add(group,'span','Ouvrir Google Traduction','traduction-libelle');
 const external=add(group,'a','','traduction-bouton');
 external.href='https://translate.google.com/?hl=fr';
 external.target='_blank';
 external.rel='noopener noreferrer';
 external.setAttribute('aria-label','Ouvrir Google Traduction (nouvelle fenêtre)');
 external.title='Ouvrir dans une fenêtre séparée';
 external.addEventListener('click',event=>{
  // Garde le lien standard pour les petits écrans, les clics modifiés
  // et les navigateurs qui bloquent l'ouverture d'une fenêtre.
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button>0)return;
  const screen=window.screen;
  if(!screen||screen.availWidth<900)return;
  const width=Math.floor(screen.availWidth/2)-20;
  const height=Math.max(320,screen.availHeight-90);
  const left=(screen.availLeft||0)+screen.availWidth-width-10;
  const top=(screen.availTop||0)+25;
  let popup;
  try{
   popup=window.open('about:blank','_blank',['popup=yes','width='+width,'height='+height,'left='+left,'top='+top,'resizable=yes','scrollbars=yes'].join(','));
   if(!popup)return;
   // Détache la nouvelle fenêtre avant de naviguer vers le site externe.
   popup.opener=null;
   popup.location.replace(external.href);
   event.preventDefault();
  }catch{
   // Ne bloque pas le lien classique si la fenêtre n'est pas utilisable.
   try{popup?.close();}catch{}
  }
 });
 const icon=add(external,'img','','traduction-icone');
 icon.src='icone-google-traduction.png';
 icon.alt='';
 icon.width=36;
 icon.height=36;
 add(translation,'p','Copie l’aide, puis ouvre Google Traduction. Place la fenêtre à côté de la consigne et colle le texte. N’y mets ni nom ni code personnel.');
 const status=add(translation,'p','','comprendre-statut');
 status.setAttribute('role','status');
 add(body,'h2','En français simple');
 const steps=add(body,'ol');
 simple.forEach(item=>add(steps,'li',item));
 const figure=add(body,'figure','','word-visual');
 const visual=add(figure,'img');
 const isSchedule=id==='horaire'||id==='horaireSolo';
 visual.src=isSchedule?'visuel-horaire-paysage.png':'repere-'+id+'.png';
 visual.alt='';
 visual.width=isSchedule?400:560;
 visual.height=isSchedule?224:250;
 add(figure,'figcaption',captions[id]);

 add(body,'h2','Mots utiles');
 const terms=add(body,'dl');
 for(const [mot,sens] of mots){
  const entry=add(terms,'div');
  add(entry,'dt',mot);
  add(entry,'dd',sens);
 }
 copy.addEventListener('click',async()=>{
  const ready=[...simple.map((v,i)=>(i+1)+'. '+v),'',...mots.map(([mot,sens])=>mot+' : '+sens)].join('\n');
  try {
   await navigator.clipboard.writeText(ready);
   status.textContent='Aide copiée.';
  } catch {
   status.textContent='Tu peux sélectionner le texte de l’aide et le copier.';
  }
 });
 reference.before(details);panel=details;
 }
 show(document.body.dataset.expected || new URLSearchParams(location.search).get('id'));
 return show;
})();

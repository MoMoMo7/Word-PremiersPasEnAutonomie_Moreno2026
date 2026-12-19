'use strict';
const expectedModels={
 ruban:[["pBold","Mon repère Word"],["p","Onglets : Accueil, Insertion, Mise en page"],["p","Groupes dans Accueil : Police, Paragraphe"],["p","Commandes de Police : Gras, Italique"],["p","Chemin : Accueil → Police → Gras"],["note","Selon ta version de Word, certains onglets peuvent avoir un autre nom."]],
 invitation:[["centerTitle","Invitation à la journée découverte"],["center","Vendredi 23 avril, de 9 h à 11 h"],["justify","L’équipe de formation invite les élèves à découvrir les ateliers. Les visiteurs peuvent poser des questions et essayer une activité avec un formateur. Il est possible de participer même sans expérience."],["p","Lieu : salle polyvalente"],["right","Contact : secrétariat de la formation"]],
 interligne:[["title","Une matinée de formation"],["line115","À neuf heures, nous visitons les ateliers. La formatrice nous présente les outils et les règles de sécurité. Chaque élève prépare son matériel."],["line2","Après la pause, nous travaillons en petits groupes. Nous notons les gestes à retenir et nous rangeons notre place."],["note","Premier bloc : interligne 1,15 et espace après 12 pt. Second bloc : interligne 2."]],
 inventaire:[["title","Inventaire de l’atelier"],["sub","Matériel"],["checkList",["Chiffon","Clé","Marteau","Mètre","Pince","Tournevis"]],["sub","Avant de partir"],["parenthesisList",["Vérifie le matériel.","Range les outils.","Nettoie ta place."]]],
 copie:[["title","Un texte à reprendre"],["sub","Texte de départ"],["messy","Le mercredi, le groupe organise un atelier de réparation. Les élèves apprennent à vérifier les outils et à préparer leur place. À la fin, chacun note une chose apprise."],["sub","Version nettoyée"],["cleanText","Le mercredi, le groupe organise un atelier de réparation. Les élèves apprennent à vérifier les outils et à préparer leur place. À la fin, chacun note une chose apprise."]],
 securite:[["centerTitle","Sécurité à l’atelier"],["sub","Avant de commencer"],["p","Porte les protections demandées. Vérifie que le matériel est en bon état."],["shadedBorder","Priorité : ne laisse jamais un outil dans le passage."],["p","En cas de problème, arrête ton travail et demande de l’aide."]],
 affichage:[["title","Mon espace de travail dans Word"],["p","Je prépare une fiche de formation. Je peux modifier l’affichage sans changer son texte ni sa taille de police."],["sub","Ce que j’ai testé :"],["p","Règle : je vois les positions et les distances."],["p","Mode Page : je vois les limites des pages."],["p","Zoom : les lettres paraissent plus grandes à l’écran, mais leur taille dans le document ne change pas."],["note","Ce sont des exemples d’observations. Écris les tiennes."]],
 plat:[["centerTitle","Salade de pois chiches"],["recipePhoto",["Salade_pois_chiches_photo.jpg","Photo de salade de pois chiches"]],["p","Une salade fraîche à partager avec des amis."],["sub","Ingrédients"],["ul",["400 g de pois chiches cuits","2 tomates","1 petit oignon","2 cuillères à soupe d’huile d’olive","Persil et jus de citron"]],["sub","Préparation"],["ol",["Égoutte les pois chiches.","Coupe les tomates et l’oignon.","Mélange le tout avec l’huile, le citron et le persil."]],["photoCredit",["Geoff Peters – Wikimedia Commons","https://commons.wikimedia.org/wiki/File:Chick_pea_salad_(5045986717).jpg","CC BY 2.0","https://creativecommons.org/licenses/by/2.0/"]],["note","Exemple de structure. Réalise ta propre recette."]],

 bilan6:[["centerGeorgiaLarge", "Choisir un apprentissage en Suisse"], ["spaced115", "En Suisse, un apprentissage en entreprise permet d’apprendre un métier en travaillant avec une équipe. Tu suis aussi des cours à l’école professionnelle. Selon le métier, les cours interentreprises te permettent de pratiquer des gestes utiles."], ["rich115", ["Une formation de ", ["mark", "deux ans"], " mène à une AFP (attestation fédérale de formation professionnelle). Une formation de ", ["mark", "trois ou quatre ans"], " mène à un CFC (certificat fédéral de capacité). ", ["em", "Un stage d’orientation peut t’aider à voir si le métier te plaît."]]], ["sub", "Ce que je prépare"], ["ul", ["Un CV qui présente mes expériences.", "Une lettre qui explique pourquoi le métier m’intéresse.", "Les documents demandés dans l’annonce."]], ["sub", "Mes premiers pas"], ["ol", ["Choisis un métier et renseigne-toi sur les tâches.", "Repère une entreprise qui propose un stage ou une place d’apprentissage.", "Lis l’annonce et prépare les documents demandés.", "Note le délai et la façon d’envoyer ta candidature."]], ["rich", ["Vérifie le ", ["u", "mode d’envoi"], " et la ", ["du", "date limite"], "."]], ["redBorder", "Attention : ne transmets pas de document personnel qui n’est pas demandé."], ["rich", [["small", "Note : garde une copie du dossier pour toi."]]], ["note", "La quatrième étape est un exemple. Tu peux proposer un autre conseil utile."]],
 poste:[["title", "Préparer son poste de travail"], ["p", "Ce matin, l’équipe prépare des kits pour l’atelier. Chaque poste doit être prêt avant le début du travail. Sur la table, il faut garder assez de place pour ouvrir une boîte et vérifier son contenu."], ["p", "Prends seulement le matériel dont tu as besoin. Laisse ton sac et ta veste au vestiaire."], ["rich", [["red", "Attention : laisse le passage libre."]]], ["sub", "Matériel"], ["ul", ["Un chiffon propre pour essuyer la table", "Un bac vide pour ranger les pièces", "Une fiche de consignes pour vérifier le matériel"]], ["sub", "Préparation"], ["ol", ["Lis la fiche de consignes. Repère le matériel dont tu as besoin.", "Nettoie la table et enlève les objets inutiles.", "Pose le bac et la fiche à côté de toi. Laisse le milieu de la table libre.", "Vérifie que rien ne gêne le passage."]], ["note", "Il y a un espace après le dernier élément de matériel. Cet espace n’est pas une ligne vide. La phrase 4 est un exemple."]],
 saisie:[["saisieTitle", "Mon premier jour à l’atelier"], ["spaced", "Lundi matin, je commence mon stage dans un atelier de réparation de vélos. À huit heures, la formatrice me présente l’équipe. Elle me montre où déposer ma veste et où trouver les outils. Avant de commencer, je lis la fiche de consignes. Je demande quel vélo je dois préparer en premier."], ["p", "L’après-midi, je range les outils à leur place et je nettoie la table. Avant de partir, je fais le point avec la formatrice. Je lui montre la fiche que j’ai remplie le matin. Elle me dit ce que je peux faire seul et ce que je dois encore apprendre."], ["rich", [["small", "Note : demain, je préparerai le matériel."]]], ["note", "La dernière phrase est un exemple. Dans ton fichier, garde ta propre phrase."]],
 police:[["blueTitle", "Atelier vélo : apprends à vérifier ton vélo"], ["spaced", "Tu viens à vélo à l’école ou tu veux apprendre à mieux l’entretenir ? Pendant cet atelier, une formatrice montre comment vérifier les pneus, les freins et les lumières. Ensuite, chacun essaie sur un vélo avec son aide. Tu peux venir même si tu n’as jamais réparé de vélo."], ["rich", ["Pour nous retrouver, viens ", ["mark", "mardi à 14 h"], " dans la ", ["mark", "salle 12"], ". L’atelier dure une heure. Les outils sont déjà sur place. Si tu n’as pas de vélo, tu peux utiliser un vélo de l’atelier. Pour participer, inscris-toi ", ["u", "à l’accueil"], " ", ["du", "avant lundi midi"], "."]], ["p", "Si tu as un vélo, tu peux l’apporter."], ["note", "La dernière phrase est un exemple. Garde ta phrase si elle explique quoi apporter."]],
 horaire:[
  ['saisieTitle','Mon horaire d’atelier'],['table',[
   ['Horaires','Lundi','Mardi','Mercredi'],['8 h–9 h','Accueil','Atelier','Cours'],['9 h–10 h','Atelier','Cours','Atelier'],
   ['10 h–11 h','Cours','Atelier','Atelier'],['11 h–12 h','—','—','Ranger les outils']
  ]],['p','Mercredi, de 11 h à 12 h, nous rangeons les outils. Pense à remettre chaque outil à sa place.'],
  ['note','La page Word est en paysage. Le titre est en gras, taille 18. Le rangement et le rappel sont des exemples : écris les tiens.']
 ],
 tableau:[
  ['title','Mon horaire d’atelier'],['tableColored',[
   ['Horaires','Lundi','Mardi','Mercredi'],['8 h–9 h','Accueil','Atelier','Cours'],['9 h–10 h','Atelier','Cours','Atelier'],['10 h–11 h','Cours','Atelier','Atelier']
  ]],['p','Les cases vertes indiquent les périodes d’atelier.']
 ],
 carte:[
  ['card',['Atelier du Pont','Réparation de vélos','Nous changeons les chambres à air.','contact@example.org']]
 ],
 schema:[
  ['diagram',['Les strigiformes','Chouette hulotte','Hibou des marais']],
  ['p','Ces deux oiseaux font partie des strigiformes.']
 ],
 magazine:[
  ['title','Les trois tamis'],['boxes',['Est-ce vrai ?','Est-ce bienveillant ?','Est-ce utile ?']],
  ['p','Avant de partager une information, vérifie qu’elle est vraie.']
 ],
 graphique:[
  ['title','Activités choisies'],['bars',[['Cuisine',6],['Vélo',4],['Dessin',3]]],
  ['p','L’activité la plus choisie est la cuisine.']
 ],
 pages:[
  ['pages',[['Je découvre les outils.',1],['Je décris une tâche.',2]]],
  ['note','« Atelier Word » est ajouté une fois dans l’en-tête. Les numéros sont automatiques.']
 ],
 sommaire:[
  ['title','Îles de Suisse'],['sub','Table des matières'],['toc',['Une île au Tessin','Une île sur le lac de Bienne','Une promenade sur une île']],
  ['sub','Une promenade sur une île'],['p','Je propose un endroit où se promener.'],
  ['note','Après modification du troisième titre, le texte et le sommaire affichent le même intitulé.']
 ],
 illustrer:[
  ['title','Une île au Tessin'],['note','L’appel de note 1 se place après le titre, dans Word.'],
  ['p','Cette petite île se trouve sur un lac. On peut s’y promener et observer les plantes.'],
  ['picture','Illustration_ile.png'],['note','Figure 1 : Une île sur le lac'],['footnote','On peut rejoindre l’île en bateau.']
 ],
 colonnes:[
  ['pagesLines',['1  Le matin, les apprentis préparent le matériel.','2  Ils vérifient la liste et demandent de l’aide.']],
  ['columns',['Le matin, les apprentis préparent le matériel.','L’après-midi, ils rangent le poste de travail.']],
  ['note','Deux fichiers : dans le premier, les lignes sont numérotées. Dans le deuxième, le texte est sur deux colonnes.'],
  ['p','Je choisis la version numérotée pour retrouver une phrase pendant la discussion.']
 ],
 tarif:[
  ['title','Prix des fruits'],['prices',[['Pommes','2,50'],['Bananes','2,80'],['Ananas','4,50'],['Mangues','12,50']]],
  ['note','Dans Word, les virgules s’alignent grâce aux tabulations décimales.']
 ],
 formulaire:[
  ['title','Fiche d’accueil à l’atelier'],['p','Matériel reçu : ☑'],['p','Date de début : 7 janvier 2027'],['p','Fonction : Stagiaire ▾'],
  ['note','Exemple de formulaire rempli. Le fichier de départ est vide et les trois champs sont modifiables.']
 ],
 lettre:[
  ['right','Fribourg, le 7 janvier 2027'],['p','Lina Martin, Fribourg'],['right','Atelier du Pont, Fribourg'],
  ['sub','Objet : Demande de stage d’observation'],['p','Madame, Monsieur,'],
  ['p','Je vous écris pour demander une journée de stage dans votre atelier. Je suis disponible le jeudi 21 janvier.'],
  ['p','Avec mes salutations distinguées.'],['right','Lina Martin']
 ],
 atelier:[
  ['titleGeorgia','Préparer son poste de travail'],['spaced','Avant de commencer, lis la consigne de la formatrice. Prépare ta place.'],
  ['p','À la fin, range les outils et nettoie la table.'],['sub','Matériel nécessaire :'],
  ['ul',['Un chiffon','Une boîte de rangement','Une fiche de consignes']]
 ],
 recette:[
  ["recipeTitle", "La ratatouille"],
  ["recipePhoto", ["Ratatouille_photo.jpg", "Photo de ratatouille"]],
  ["rich", ["Aujourd’hui, nous préparons une ratatouille pour quatre personnes. ", ["em", "Tu peux la préparer à l’avance et la réchauffer plus tard."]]],
  ["p", "Avant de commencer, prépare le matériel : une planche à découper, un couteau, un saladier et une grande poêle."],
  ["sub", "Ingrédients"],
  ["ul", ["350 g d’aubergines", "350 g de courgettes", "350 g de poivrons", "350 g d’oignons", "500 g de tomates bien mûres", "3 gousses d’ail", "De l’huile d’olive", "Un peu de thym"]],
  ["sub", "Préparation"],
  ["ol", ["Lave les aubergines, les courgettes, les poivrons et les tomates. Coupe-les en morceaux et mets-les dans le saladier.", "Épluche les oignons et l’ail. Coupe-les, puis fais-les revenir dans la poêle avec un peu d’huile.", "Ajoute les légumes et le thym. Laisse cuire à feu doux jusqu’à ce que les légumes soient tendres. Remue de temps en temps.", "Sers la ratatouille chaude, avec du riz."]],
  ["note", "La phrase 4 est un exemple : écris la tienne."]
 ],
 gras:[['title','Mon premier jour à l’atelier'],['p','À 8 h, Nora me présente l’équipe. Elle me montre où poser mon sac.']]
};
Object.assign(expectedModels,{"mise-en-page":[["layoutPage","Informations de l’atelier"],["note","A4 en paysage : 29,7 × 21 cm. Marges : 2 cm sur les quatre côtés. Titre centré, gras, taille 20."]],"horaire":[["saisieTitle","Mon horaire d’atelier"],["table",[["Horaires","Lundi","Mardi","Mercredi","Jeudi"],["8 h–9 h","Accueil","Atelier","Cours","Cours"],["9 h–10 h","Atelier","Cours","Atelier","Atelier"],["10 h–11 h","Cours","Atelier","Atelier","Cours"],["11 h–12 h","—","—","Ranger les outils","Atelier"]]],["p","Mercredi, de 11 h à 12 h, nous rangeons les outils."],["note","La dernière activité du mercredi est un exemple."]],"tableau":[["mergedTable",["Programme de l’atelier",[["Horaires","Lundi","Mardi","Mercredi","Jeudi"],["8 h–9 h","Accueil","Atelier","Cours","Cours"],["9 h–10 h","Atelier","Cours","Atelier","Atelier"],["10 h–11 h","Cours","Atelier","Atelier","Cours"],["11 h–12 h","—","—","Ranger les outils","Atelier"]]]],["p","Les cases vertes indiquent les périodes d’atelier."],["note","Cellules centrées, bordures visibles et une cellule fusionnée au-dessus des jours."]],"semaine":[["centerTitle","Ma semaine"],["weekTable",[["Horaires","Lun.","Mar.","Mer.","Jeu.","Ven.","Sam.","Dim."],["8 h–10 h","Cours","Cours","Stage","Cours","Stage","Repos","Repos"],["10 h–12 h","Cours","Stage","Stage","Cours","Stage","Sport","Repos"],["13 h–15 h","Stage","Cours","Cours","Stage","Cours","Loisirs","Loisirs"],["15 h–17 h","Sport","Repos","Sport","Repos","Sport","Repos","Repos"]]],["p","Les cases vertes indiquent les périodes de cours."],["p","J’ai prévu du sport après les cours le lundi et le mercredi."],["note","Exemple fictif : garde tes propres activités et ta légende."]],"carte":[["cardSized",["Atelier du Pont","Réparation de vélos","Nous changeons les chambres à air.","contact@example.org"]],["note","Largeur 8,4 cm ; hauteur 5 cm. Marges intérieures : haut 0,2 cm, bas 0 cm, gauche 0,3 cm, droite 0,15 cm."]],"neuf-cartes":[["nineCards",["Atelier du Pont","Réparation de vélos","Nous changeons les chambres à air.","contact@example.org"]],["note","Une feuille A4 paysage, 3 colonnes × 3 lignes ; 8,4 × 5 cm par carte ; espacement 0,1 cm."]],"schema":[["familyTree",["Les strigiformes","Chouette hulotte","Hibou des marais","Effraie des clochers","Hibou grand-duc","Chevêche d’Athéna"]],["p","Ces cinq oiseaux appartiennent à l’ordre des strigiformes."],["note","Les rectangles et les connecteurs sont regroupés dans Word."]],"region":[["regionPhotos",["Canton de Fribourg",[["Fribourg_photo.jpg","Vieille ville de Fribourg"],["Gruyeres_photo.jpg","Château de Gruyères"],["Moleson_photo.jpg","Le Moléson"],["Fondue_photo.jpg","Fondue moitié-moitié"]]]],["photoCredit",["Émile Beguin – Wikimedia Commons","https://commons.wikimedia.org/wiki/File:Fribourg_-_depuis_le_plateau_de_P%C3%A9rolles.jpg","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"]],["photoCredit",["Michael Ehinger – Wikimedia Commons","https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Gruy%C3%A8res.JPG","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"]],["photoCredit",["Urs.Schmid007 – Wikimedia Commons","https://commons.wikimedia.org/wiki/File:Le_Mol%C3%A9son_barn.jpg","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"]],["photoCredit",["JHG (Julien29), retouche NobbiP – Wikimedia Commons","https://commons.wikimedia.org/wiki/File:Swiss_fondue_2.jpg","Domaine public","https://creativecommons.org/publicdomain/mark/1.0/"]],["note","Les photos remplissent quatre ellipses reliées au nuage central. Les légendes et les crédits sont visibles."]],"image":[["transformPhoto","Telephone_photo.jpg"],["photoCredit",["Douglas Perkins – Wikimedia Commons","https://commons.wikimedia.org/wiki/File:Galaxy_Note_4_on_White_Table_4.jpg","CC BY 4.0","https://creativecommons.org/licenses/by/4.0/"]],["note","Exemple de présentation : le sujet de la deuxième image est isolé. Dans Word, le résultat de la suppression du fond dépend de la photo et des zones que tu conserves."]],"magazine":[["magazinePhoto",["Smartphone_photo.jpg","Les trois tamis","Est-ce vrai ?","Est-ce bienveillant ?","Est-ce utile ?"]],["p","Avant de partager une information, vérifie qu’elle est vraie."],["photoCredit",["MartinThoma – Wikimedia Commons","https://commons.wikimedia.org/wiki/File:Glass-smartphone-table.jpg","CC0 1.0","https://creativecommons.org/publicdomain/zero/1.0/"]]],"graphique":[["title","Activités choisies"],["verticalBars",{"labels":["Cuisine","Vélo","Dessin"],"series":[{"name":"Choix","data":[6,4,3]}],"unit":"Nombre d’élèves"}],["p","L’activité la plus choisie est la cuisine."]],"sondage":[["title","Nos habitudes numériques"],["verticalBars",{"labels":["Enregistrer","Renommer","Dossier","Mise en page","Graphique"],"series":[{"name":"Oui","data":[19,16,14,9,6]},{"name":"Non","data":[3,6,8,13,16]}],"unit":"Nombre d’élèves"}],["p","Le thème Enregistrer un fichier a le plus de Oui : 19."],["p","Insérer un graphique a le plus de Non : 16."]],"graphique-personnel":[["title","Moyens de transport (données fictives)"],["table",[["Trajet","Nombre de personnes"],["Bus",8],["Train",5],["Vélo",4],["À pied",3]]],["verticalBars",{"labels":["Bus","Train","Vélo","À pied"],"series":[{"name":"Personnes","data":[8,5,4,3]}],"unit":"Nombre de personnes"}],["p","Le bus est plus utilisé que le train. Trois personnes se déplacent à pied."],["note","Crée ton propre exemple à partir de tes données."]]});
Object.assign(expectedModels,{"dossier-iles":[["dossierPages",{"pages":[{"title":"Les îles de Suisse","lines":["Lina","406004"]},{"title":"Les îles de Brissago","lines":["Au Tessin, deux îles se trouvent sur le lac Majeur. La plus grande accueille un jardin botanique. On y observe des plantes de régions du monde très différentes.","Accès : on rejoint le jardin en bateau."]},{"title":"L’île Saint-Pierre","lines":["Sur le lac de Bienne, l’île Saint-Pierre est aujourd’hui une presqu’île. Les chemins traversent des paysages de forêt et de nature. C’est un endroit agréable pour une promenade.","Accès : on peut y aller à pied depuis Cerlier ou prendre un bateau selon la saison."]},{"title":"L’île d’Ufenau","lines":["Cette île se trouve sur le lac de Zurich. On peut y découvrir des bâtiments anciens, dont la chapelle Saint-Martin. Le lieu appartient à une réserve naturelle.","Accès : on rejoint l’île par bateau."]}],"header":false}],["note","Quatre pages : une couverture et une page par île. Les lignes Accès sont encore sous les textes."]],"pages":[["dossierPages",{"pages":[{"title":"Les îles de Suisse","lines":["Lina","406004"]},{"title":"Les îles de Brissago","lines":["Au Tessin, deux îles se trouvent sur le lac Majeur. La plus grande accueille un jardin botanique. On y observe des plantes de régions du monde très différentes.","Accès : on rejoint le jardin en bateau."]}],"header":true,"numbering":[1,2]}],["note","Exemple de deux des quatre pages. Les en-têtes se répètent. Word affiche les numéros automatiquement."]],"sommaire":[["dossierIndex",{"title":"Table des matières","rows":[["Les îles de Brissago",3],["L’île Saint-Pierre",4],["L’île d’Ufenau et son patrimoine",5]],"page":2}],["sub","L’île d’Ufenau et son patrimoine"],["p","Le nouveau titre apparaît dans le texte et dans le sommaire."],["note","Les numéros sont indicatifs : vérifie le résultat calculé par Word."]],"illustrer":[["islandPage",{"title":"Les îles de Brissago","body":"Au Tessin, deux îles se trouvent sur le lac Majeur. La plus grande accueille un jardin botanique. On y observe des plantes de régions du monde très différentes.","src":"Brissago_photo.jpg","caption":"Figure 1 : Les îles de Brissago","note":"Accès : on rejoint le jardin en bateau.","page":3,"num":1}],["photoCredit",["Beat Ruest – Wikimedia Commons","https://commons.wikimedia.org/wiki/File:Brissago-Inseln_von_Ost.jpg","CC BY 4.0","https://creativecommons.org/licenses/by/4.0/"]],["islandPage",{"title":"L’île Saint-Pierre","body":"Sur le lac de Bienne, l’île Saint-Pierre est aujourd’hui une presqu’île. Les chemins traversent des paysages de forêt et de nature. C’est un endroit agréable pour une promenade.","src":"Saint_Pierre_photo.jpg","caption":"Figure 2 : Le lac de Bienne et l’île Saint-Pierre","note":"Accès : on peut y aller à pied depuis Cerlier ou prendre un bateau selon la saison.","page":4,"num":2}],["photoCredit",["Huk2020 – Wikimedia Commons","https://commons.wikimedia.org/wiki/File:191215_Ile_St._Pierre.jpg","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"]],["islandPage",{"title":"L’île d’Ufenau et son patrimoine","body":"Cette île se trouve sur le lac de Zurich. On peut y découvrir des bâtiments anciens, dont la chapelle Saint-Martin. Le lieu appartient à une réserve naturelle.","src":"Ufenau_photo.jpg","caption":"Figure 3 : La chapelle Saint-Martin sur l’île d’Ufenau","note":"Accès : on rejoint l’île par bateau.","page":5,"num":3}],["photoCredit",["Roland zh – Wikimedia Commons","https://commons.wikimedia.org/wiki/File:Ufenau_-_St._Martinskapelle_IMG_0890.jpg","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"]],["note","Le chiffre après le titre renvoie à la note de bas de page. Chaque légende est numérotée par Word."]],"table-illustrations":[["dossierIndex",{"title":"Table des illustrations","rows":[["Figure 1 : Les îles de Brissago",3],["Figure 2 : Le lac de Bienne et l’île Saint-Pierre",4],["Figure 3 : Chapelle Saint-Martin, Ufenau",5]],"page":6}],["note","La dernière légende est modifiée et la liste des figures est à jour. Les pages dépendent de ton document Word."]],"colonnes":[["annotationPage",{"title":"Un dessin, deux regards","intro":"Introduction : un récit original pour travailler la lecture.","lines":["Dans le bus qui le conduit à son stage, Milo observe les gens.","Une jeune femme dessine dans un carnet.","Il voit un trait courbé, puis deux petits points.","Pour lui, cela ressemble à une colline.","La jeune femme sourit et tourne le carnet.","Elle explique que son dessin représente une vague au bord d’un lac.","Milo comprend que deux personnes peuvent regarder la même chose","et imaginer des images différentes."],"question":"Question : pourquoi les personnes interprètent-elles le dessin différemment ?"}],["note","Extrait illustratif du texte. Les numéros de ligne exacts sont calculés par Word selon la largeur de la page."]],"bilingue":[["bilingualPage",{"title":"Apprendre à retrouver son calme","languages":[{"name":"Français","paras":["Quand je suis en colère, je peux faire une courte pause. Je prends le temps de respirer et de réfléchir avant de parler. Je peux aussi m’éloigner quelques minutes de la situation.","Lorsque je suis plus calme, j’écoute l’autre personne. Je dis ce qui me dérange avec des mots simples, sans l’insulter. Si je ne trouve pas de solution, je demande de l’aide à une personne de confiance.","Il est normal de ne pas être toujours d’accord. L’important est de chercher une solution sans faire de mal à quelqu’un."]},{"name":"English (exemple)","paras":["When I am angry, I can take a short break. I take time to breathe and think before I speak. I can also step away from the situation for a few minutes.","When I am calmer, I listen to the other person. I explain what bothers me in simple words, without insulting them. If I cannot find a solution, I ask someone I trust for help.","It is normal not to agree all the time. The important thing is to look for a solution without hurting anyone."]}]}],["note","La traduction anglaise est uniquement un exemple. Utilise la langue de ton choix. Les titres sont sur toute la largeur."]],"amitie":[["dossierPages",{"pages":[{"title":"L’amitié","lines":["Lina","406004"]},{"title":"Table des matières","lines":["Écouter et se faire confiance … 3","S’entraider … 4","Partager et grandir … 5"]},{"title":"Écouter et se faire confiance","lines":["Un ami peut nous écouter lorsque nous avons besoin de parler. La confiance se construit petit à petit. Nous respectons ce que l’autre veut garder pour lui."],"src":"Discussion_photo.jpg","caption":"Figure 1 : Échanger et écouter"},{"title":"S’entraider","lines":["Un geste simple peut aider un ami : expliquer une consigne, accompagner une personne ou lui donner du temps. L’aide fonctionne dans les deux sens."],"src":"Salade_pois_chiches_photo.jpg","caption":"Figure 2 : Partager un repas"},{"title":"Partager et grandir","lines":["Les amis peuvent avoir des goûts et des cultures différents. En discutant, ils découvrent de nouvelles idées. Une amitié laisse à chacun la liberté de faire ses propres choix.","Conclusion : Pour moi, une amitié se construit avec le respect et la confiance."],"src":"Fribourg_photo.jpg","caption":"Figure 3 : Découvrir un lieu ensemble"},{"title":"Table des illustrations","lines":["Figure 1 : Échanger et écouter … 3","Figure 2 : Partager un repas … 4","Figure 3 : Découvrir un lieu ensemble … 5"]}],"header":true,"friendship":true}],["note","Note de bas de page (exemple) : J’ai adapté un modèle de texte créé avec ChatGPT. Les trois images ont chacune un crédit."],["photoCredit",["Advaithacademy – Wikimedia Commons","https://commons.wikimedia.org/wiki/File:Students_engagement.jpg","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"]],["photoCredit",["Geoff Peters – Wikimedia Commons","https://commons.wikimedia.org/wiki/File:Chick_pea_salad_(5045986717).jpg","CC BY 2.0","https://creativecommons.org/licenses/by/2.0/"]],["photoCredit",["Émile Beguin – Wikimedia Commons","https://commons.wikimedia.org/wiki/File:Fribourg_-_depuis_le_plateau_de_P%C3%A9rolles.jpg","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"]],["note","Exemple de structure, pas de texte à reproduire à l’identique. Garde ton propre texte et tes propres choix."]]});
Object.assign(expectedModels,{"tarif":[["title","Offre de prix – matériel de bureau"],["priceAligned",[["Cahier","2,50 CHF"],["Classeur","5,80 CHF"],["Boîte de crayons","12,40 CHF"],["Ramette de papier","24,90 CHF"]]],["note","Exemple : les quatre virgules sont alignées avec un taquet décimal. Choisis ton propre quatrième article."]],"formulaire":[["title","Fiche d’accueil à l’atelier"],["proForm",[["Nom :","Martin"],["Prénom :","Lina"],["Matériel reçu :","☑"],["Formation :","☐"],["Date de début :","7 janvier 2027"],["Fonction :","Stagiaire ▾"]]],["note","Exemple de copie remplie. Dans ton fichier Word, les deux cases, le sélecteur de date et la liste sont de vrais contrôles de contenu, pas des symboles tapés. Garde le formulaire original vide."]],"anatomie-lettre":[["letterPage",{"date":"Fribourg, le 18 janvier 2027","sender":["Lina Martin","Rue des Lilas 8","1700 Fribourg"],"recipient":["Atelier du Pont","À l’attention de Madame Sarah Blanc","Rue du Parc 3","1700 Fribourg"],"object":"Demande de renseignements","appeal":"Madame,","body":["Je vous écris au sujet de votre atelier de réparation de vélos.","Je souhaite découvrir les activités proposées aux jeunes.","Pourriez-vous m’indiquer les horaires de visite ?","Je vous remercie pour votre réponse.","Je vous prie d’agréer, Madame, mes salutations distinguées."],"signature":["Lina Martin"]}],["note","Le texte compte cinq paragraphes. Les étiquettes du modèle annoté ne figurent pas dans la lettre finale."]],"offre-solaria":[["letterPage",{"date":"Fribourg, le 26 mai 2025","sender":["Entreprise Solaria SA","Rue du Marché 12","1700 Fribourg","026 123 45 67","contact@solaria.ch"],"recipient":["Monsieur Jean Morel","Responsable Achats","Papeterie Morel","Avenue de la Gare 5","1000 Lausanne"],"object":"Offre de fourniture de matériel de bureau","appeal":"Monsieur,","body":["Nous faisons suite à votre demande du 20 mai 2025 concernant notre offre de fournitures de bureau écologiques.","Veuillez trouver ci-joint notre catalogue ainsi qu’une proposition tarifaire valable jusqu’au 30 juin 2025.","Nos produits sont issus de filières durables et certifiés FSC, et nous vous garantissons une livraison sous les 3 jours ouvrables dès réception de la commande.","Restant à votre disposition pour toute information complémentaire ou demande spécifique, nous vous prions d’agréer, Monsieur, nos salutations les meilleures."],"signature":["Camille Durand","Assistante commerciale","Solaria SA"]}],["note","Le contenu du modèle de Solaria est conservé mot pour mot. La dernière phrase regroupe la conclusion et les salutations. Les documents annoncés sont déjà mentionnés dans le texte."]],"excuse":[["letterPage",{"date":"Fribourg, le 18 janvier 2027","sender":["Lina Martin","Rue des Lilas 8","1700 Fribourg"],"recipient":["École des Rives","Madame Claire Robert","Rue du Jardin 4","1700 Fribourg"],"object":"Mon absence au cours du 14 janvier 2027","appeal":"Madame,","body":["Je me permets de vous écrire pour m’excuser de mon absence au cours d’allemand le 14 janvier 2027.","Mon absence était due à un rendez-vous important.","Je vais demander à un camarade les devoirs et rattraper le cours.","Je vous remercie pour votre compréhension.","Je vous prie d’agréer, Madame, mes salutations distinguées."],"signature":["Lina Martin"]}],["note","Exemple de lettre d’excuse fictive. Utilise tes propres phrases."]],"lettre":[["letterPage",{"date":"Fribourg, le 18 janvier 2027","sender":["Lina Martin","Rue des Lilas 8","1700 Fribourg"],"recipient":["Atelier du Pont","Service de formation","Rue du Parc 3","1700 Fribourg"],"object":"Demande de stage d’observation","appeal":"Madame, Monsieur,","body":["Je souhaite découvrir le métier de mécanicien de cycles.","J’aime réparer des objets et travailler avec mes mains.","Serait-il possible d’effectuer une journée de stage dans votre atelier le 25 janvier 2027 ?","Je vous remercie pour votre réponse et reste à votre disposition.","Je vous prie d’agréer, Madame, Monsieur, mes salutations distinguées."],"signature":["Lina Martin"]}],["note","Exemple : adapte le métier, la motivation et la date à ton propre projet."]],"reclamation":[["letterPage",{"date":"Fribourg, le 18 janvier 2027","sender":["Lina Martin","Rue des Lilas 8","1700 Fribourg"],"recipient":["Atelier Nova","Service clientèle","Rue des Ateliers 5","1700 Fribourg"],"object":"Réclamation concernant la commande CA-104","appeal":"Madame, Monsieur,","body":["Le 11 janvier 2027, j’ai acheté un casque audio auprès de votre entreprise pour 49 CHF (commande CA-104).","J’ai reçu le casque le 14 janvier 2027. Il ne fonctionne pas.","Je vous demande de bien vouloir échanger le produit.","Je vous remercie de m’indiquer la procédure à suivre.","Je vous prie d’agréer, Madame, Monsieur, mes salutations distinguées."],"signature":["Lina Martin"]}],["note","Exemple du cas A. Si tu as choisi la lampe (cas B), adapte les dates, le produit, le problème et le numéro de commande."]],"reponse":[["letterPage",{"date":"Fribourg, le 19 janvier 2027","sender":["Atelier Nova","Service clientèle","Rue des Ateliers 5","1700 Fribourg"],"recipient":["Lina Martin","Rue des Lilas 8","1700 Fribourg"],"object":"Réponse à votre réclamation – commande CA-104","appeal":"Madame,","body":["Nous avons bien reçu votre lettre concernant le casque audio de la commande CA-104.","Nous sommes désolés que le casque reçu ne fonctionne pas.","Nous vous proposons de le remplacer gratuitement. Nous vous invitons à nous contacter pour organiser le retour.","Nous vous remercions pour votre compréhension.","Nous vous prions d’agréer, Madame, nos salutations distinguées."],"signature":["Camille Durand","Service clientèle","Atelier Nova"]}],["note","Exemple de réponse au cas A (casque audio). Dans le cas B, réponds à la réclamation réelle reçue de ton camarade. Conserve la version Word et le PDF."]]});
expectedModels.candidature=[["title", "1. CV – exemple fictif"], ["applicationCV", {"name": "Lina Martin", "subtitle": "Candidature pour un stage d’observation", "contact": "lina@example.org · 1700 Fribourg (coordonnées fictives)", "sections": [["Profil", "Je souhaite découvrir le métier de mécanicienne de cycles."], ["Formation", "2026–2027 : classe d’intégration, école professionnelle fictive."], ["Expérience", "2026 : participation à un atelier de réparation de vélos."], ["Compétences", "Ranger et préparer le matériel, travailler en équipe, utiliser Word."], ["Langues", "Français A2, espagnol (langue première)."]]}], ["title", "2. Lettre de motivation – exemple fictif"], ["letterPage", {"date": "Fribourg, le 18 janvier 2027", "sender": ["Lina Martin", "1700 Fribourg", "lina@example.org"], "recipient": ["Atelier du Pont (entreprise fictive)", "1700 Fribourg"], "object": "Demande de stage d’observation", "appeal": "Madame, Monsieur,", "body": ["Je suis en classe d’intégration et je souhaite effectuer un stage d’observation dans votre atelier de réparation de vélos.", "J’aime travailler en équipe et manipuler des outils. J’ai déjà participé à un atelier de réparation de vélos.", "Je souhaiterais découvrir votre métier et apprendre à préparer et entretenir les vélos. Serait-il possible d’effectuer une journée de stage ?", "Je vous remercie pour l’attention portée à ma candidature.", "Je vous prie d’agréer, Madame, Monsieur, mes salutations distinguées."], "signature": ["Lina Martin"], "annex": "Curriculum vitæ"}], ["title", "3. Courriel – exemple de brouillon"], ["submissionEmail", {"recipient": "Adresse donnée par ton enseignant", "subject": "Candidature de stage – Lina – 406004", "body": ["Madame, Monsieur,", "Je vous transmets en pièces jointes mon CV et ma lettre de motivation pour un stage d’observation.", "Je vous remercie pour votre attention.", "Meilleures salutations,", "Lina Martin"], "attachments": ["Activite_44_CV_Lina_406004.pdf", "Activite_44_Lettre_motivation_Lina_406004.pdf"]}], ["note", "Garde aussi les deux fichiers Word. Utilise des données fictives et demande l’accord de ton enseignant avant tout envoi."]];
const expectedChecks={
 atelier:['Le titre est en Georgia et en gras.','Un espace sépare les deux paragraphes.','Les trois éléments de matériel ont une puce.'],
 recette:['Le titre est en taille 24.','Le conseil est en italique.','Les huit ingrédients ont des puces.','Les étapes sont numérotées et la quatrième est écrite par toi.','La photo est centrée sous le titre, de taille adaptée et ne cache pas le texte.'],
 gras:['Le titre est en gras, le texte dessous ne change pas.']
};
function expAdd(parent,tag,value='',cls=''){
 const node=document.createElement(tag);
 if(cls) node.className=cls;
 node.textContent=value;
 parent.append(node);
 return node;
}
function expModel(box,entries){
 for(const [k,v] of entries){
  if(k==='centerTitle'||k==='centerGeorgiaLarge')expAdd(box,'p',v,'example-title example-center '+(k==='centerGeorgiaLarge'?'example-georgia example-large':''));
  else if(k==='checkList'||k==='parenthesisList'){const list=expAdd(box,k==='checkList'?'ul':'ol','',k==='checkList'?'example-checklist':'example-parentheses');v.forEach(s=>expAdd(list,'li',s));}
  else if(k==='messy'){const p=expAdd(box,'p');const mid=v.indexOf('Les élèves');const end=v.indexOf('À la fin');expAdd(p,'span',v.slice(0,mid),'example-messy-a');expAdd(p,'span',v.slice(mid,end),'example-messy-b');expAdd(p,'span',v.slice(end),'example-messy-c');}
  else if(k==='photoCredit'){const credit=expAdd(box,'p','Photo : ','recipe-photo-credit');const a=expAdd(credit,'a',v[0]);a.href=v[1];a.target='_blank';a.rel='noopener noreferrer';credit.append(' · ');const l=expAdd(credit,'a',v[2]);l.href=v[3];l.target='_blank';l.rel='noopener noreferrer';credit.append(' (image redimensionnée).');}
  else if(k==='title'||k==='sub')expAdd(box,'p',v,'example-'+k);
  else if(k==='recipeTitle'||k==='saisieTitle'||k==='blueTitle')expAdd(box,'p',v,'example-title example-'+k);
  else if(k==='titleGeorgia'||k==='titleLarge'||k==='titleGeorgiaLarge')expAdd(box,'p',v,'example-title '+(k.includes('Georgia')?'example-georgia ':'')+(k.includes('Large')?'example-large':''));
  else if(k==='rich'||k==='rich115'){const p=expAdd(box,'p','',k==='rich115'?'example-rich115':'');for(const x of v){if(typeof x==='string')p.append(x);else if(x[0]==='em'||x[0]==='mark')expAdd(p,x[0],x[1]);else expAdd(p,'span',x[1],'example-'+x[0]);}}
  else if(k==='ul'||k==='ol'){const list=expAdd(box,k);v.forEach(s=>expAdd(list,'li',s));}
  else if(k==='highlight'){const p=expAdd(box,'p');expAdd(p,'mark',v[0]);p.append(v[1]);}
  else if(k==='marks'){const p=expAdd(box,'p');for(const x of v){if(Array.isArray(x))expAdd(p,'mark',x[0]);else p.append(x);}}
  else if(k==='letterPage'){letterVisual.makePage(box,v);}
  else if(k==='applicationCV'){
   const paper=expAdd(box,'div','','letter-page cv-model');
   expAdd(paper,'h4',v.name,'cv-name');expAdd(paper,'p',v.subtitle,'cv-subtitle');expAdd(paper,'p',v.contact,'cv-contact');
   for(const [heading,value] of v.sections){expAdd(paper,'h5',heading,'cv-heading');expAdd(paper,'p',value);}
  }
  else if(k==='submissionEmail'){
   const mail=expAdd(box,'div','','submission-email');
   const fields=expAdd(mail,'div','','submission-fields');
   expAdd(fields,'p','À : '+v.recipient);expAdd(fields,'p','Objet : '+v.subject);
   const copy=expAdd(mail,'div','','submission-body');v.body.forEach(p=>expAdd(copy,'p',p));
   expAdd(mail,'strong','Pièces jointes (2 PDF)');
   for(const name of v.attachments)expAdd(mail,'p',name,'submission-attachment');
  }
  else if(k==='priceAligned'){
   const grid=expAdd(box,'div','','price-model');for(const [label,amount] of v){
    const [a,b]=amount.split(',');expAdd(grid,'span',label);expAdd(grid,'span',a,'price-int');expAdd(grid,'span',','+b,'price-dec');
   }
  }else if(k==='proForm'){
   const form=expAdd(box,'div','','pro-form-example');
   for(const [label,value] of v){const row=expAdd(form,'div','','pro-form-row');expAdd(row,'strong',label);expAdd(row,'span',value,/[☑☐]/.test(value)?'pro-form-check':'pro-form-value');}
  }
  else if(k==='dossierPages'){
   const grid=expAdd(box,'div','','dossier-page-grid');
   for(const [i,page] of v.pages.entries()){
    const paper=expAdd(grid,'div','','dossier-model-page');
    if(v.header){const header=expAdd(paper,'div','','model-header');['Lina','Éducation numérique',v.friendship?'L’amitié':'Les îles de Suisse'].forEach(x=>expAdd(header,'span',x));}
    expAdd(paper,'h4',page.title,'model-page-title'+(i===0?' model-cover-title':''));
    if(i===0&&v.friendship)expAdd(paper,'sup','1','model-note-call');
    for(const line of page.lines)expAdd(paper,'p',line);
    if(page.src){const img=expAdd(paper,'img','','model-dossier-photo');img.src=page.src;img.alt=page.caption;expAdd(paper,'p',page.caption,'model-caption');expAdd(paper,'p','Crédit photo : voir la source ci-dessous.','model-credit');}
    if(i===0&&v.friendship)expAdd(paper,'p','1. J’ai adapté un modèle de texte créé avec ChatGPT.','model-footnote');
    const footer=expAdd(paper,'div','','model-footer');
    if(v.header){['406004','Date du jour',String(v.numbering?.[i]??i+1)].forEach(x=>expAdd(footer,'span',x));}
    else expAdd(footer,'span','Page '+(i+1));
   }
  }else if(k==='dossierIndex'){
   const paper=expAdd(box,'div','','dossier-index-page');expAdd(paper,'h4',v.title,'example-title');
   for(const [label,page] of v.rows){const line=expAdd(paper,'div','','index-line');expAdd(line,'span',label);expAdd(line,'span','','index-dots');expAdd(line,'strong',String(page));}
   expAdd(paper,'p',String(v.page),'index-pageno');
  }else if(k==='islandPage'){
   const paper=expAdd(box,'div','','island-model-page');
   const title=expAdd(paper,'h4',v.title,'example-title');expAdd(title,'sup',String(v.num));expAdd(paper,'p',v.body);
   const fig=expAdd(paper,'figure','','island-model-figure');const img=expAdd(fig,'img');img.src=v.src;img.alt=v.caption;expAdd(fig,'figcaption',v.caption);
   expAdd(paper,'p',v.num+'. '+v.note,'model-footnote');expAdd(paper,'p',String(v.page),'index-pageno');
  }else if(k==='annotationPage'){
   const paper=expAdd(box,'div','','annotation-model');expAdd(paper,'h4',v.title,'example-title');expAdd(paper,'p',v.intro);
   expAdd(paper,'div','Saut de section continu','section-break-example');
   for(const [i,text] of v.lines.entries()){const line=expAdd(paper,'div','','annotation-line');expAdd(line,'span',String(i+1),'annotation-number');expAdd(line,'span',text);}
   expAdd(paper,'div','Saut de section continu','section-break-example');expAdd(paper,'p',v.question);
  }else if(k==='bilingualPage'){
   const paper=expAdd(box,'div','','bilingual-model');expAdd(paper,'h4',v.title,'example-title example-center');
   for(const lang of v.languages){expAdd(paper,'h5',lang.name,'example-sub');const text=expAdd(paper,'div','','bilingual-columns');for(const para of lang.paras)expAdd(text,'p',para);}
  }
  else if(k==='layoutPage'){
   const page=expAdd(box,'div','','example-landscape');const area=expAdd(page,'div','','example-page-area');expAdd(area,'p',v,'example-title example-center');
  }else if(k==='mergedTable'){
   const wrap=expAdd(box,'div','','example-scroll'),table=expAdd(wrap,'table','','starter-grid example-merged');
   const first=table.insertRow(),title=expAdd(first,'th',v[0],'example-merge-title');title.colSpan=v[1][0].length;
   for(const [i,row] of v[1].entries()){const tr=table.insertRow();for(const [j,item] of row.entries()){const cell=expAdd(tr,i===0||j===0?'th':'td',item,item==='Atelier'?'example-tint':'');if(i===0)cell.scope='col';else if(j===0)cell.scope='row';}}
  }else if(k==='cardSized'||k==='nineCards'){
   const sheet=expAdd(box,'div','',k==='nineCards'?'example-nine':'example-single-card');
   for(let i=0;i<(k==='nineCards'?9:1);i++){const card=expAdd(sheet,'div','','example-print-card');expAdd(card,'span','●','card-mark');expAdd(card,'strong',v[0]);v.slice(1).forEach(item=>expAdd(card,'span',item));}
  }else if(k==='familyTree'){
   const tree=expAdd(box,'div','','example-family');expAdd(tree,'strong',v[0],'family-root');expAdd(tree,'div','','family-stem');
   const leaves=expAdd(tree,'div','','family-leaves');v.slice(1).forEach(item=>{const leaf=expAdd(leaves,'div','','family-leaf');expAdd(leaf,'span',item);});
  }else if(k==='regionPhotos'){
   const region=expAdd(box,'div','','example-region');const top=expAdd(region,'div','','region-pair');const bottom=expAdd(region,'div','','region-pair');
   const pair=(parent,entries)=>entries.forEach(([url,caption])=>{const node=expAdd(parent,'figure','','region-photo');const img=expAdd(node,'img');img.src=url;img.alt=caption;expAdd(node,'figcaption',caption);});
   pair(top,v[1].slice(0,2));expAdd(region,'div','↖　　　　　　　　↗','region-arrows');expAdd(region,'strong',v[0],'region-cloud');expAdd(region,'div','↙　　　　　　　　↘','region-arrows');pair(bottom,v[1].slice(2));
  }else if(k==='transformPhoto'){
   const row=expAdd(box,'div','','example-transform');const a=expAdd(row,'figure');const original=expAdd(a,'img');original.src=v;original.alt='Photographie originale';expAdd(a,'figcaption','Original');
   const b=expAdd(row,'figure');const mount=expAdd(b,'div','','example-cutout-mount');const cut=expAdd(mount,'img','','example-cutout');cut.src=v;cut.alt='Aperçu illustratif du téléphone sans fond';expAdd(b,'figcaption','Image modifiée – aperçu illustratif');
  }else if(k==='magazinePhoto'){
   expAdd(box,'p',v[1],'example-title example-center');
   const magazine=expAdd(box,'div','','example-magazine');const img=expAdd(magazine,'img');img.src=v[0];img.alt='Un téléphone sur une table';
   const column=expAdd(magazine,'div','','magazine-questions');v.slice(2).forEach((q,i)=>expAdd(column,'p',q,i===0?'magazine-highlight':''));
  }else if(k==='verticalBars'){
   const chart=expAdd(box,'div','','example-vchart');expAdd(chart,'p',v.unit,'example-chart-unit');const legend=expAdd(chart,'div','','example-vlegend');
   v.series.forEach((serie,i)=>expAdd(legend,'span',serie.name,'series-'+i));
   const plot=expAdd(chart,'div','','example-vplot');const max=Math.max(1,...v.series.flatMap(s=>s.data));
   v.labels.forEach((label,i)=>{const col=expAdd(plot,'div','','example-vcol');const bars=expAdd(col,'div','','example-vbars');v.series.forEach((serie,j)=>{const bar=expAdd(bars,'div','','example-vbar series-'+j);bar.style.setProperty('--bar-height',Math.max(0,serie.data[i])/max*100+'%');bar.setAttribute('aria-label',label+' : '+serie.name+' '+serie.data[i]);expAdd(bar,'span',String(serie.data[i]));});expAdd(col,'span',label,'example-vlabel');});
  }
  else if(k==='table'||k==='tableColored'||k==='weekTable'){
   const div=expAdd(box,'div','','example-scroll'),table=expAdd(div,'table','','starter-grid');
   for(const [i,row] of v.entries()){
    const tr=table.insertRow();
    for(const [j,line] of row.entries()){
     const cell=expAdd(tr,i===0||j===0?'th':'td',line,(k==='tableColored'&&line==='Atelier'||k==='weekTable'&&line==='Cours')?'example-tint':'');
     if(i===0)cell.scope='col';else if(j===0)cell.scope='row';
    }
   }
  }else if(k==='card'){
   const card=expAdd(box,'div','','example-card');expAdd(card,'p',v[0],'example-sub');v.slice(1).forEach(x=>expAdd(card,'p',x));
  }else if(k==='diagram'||k==='boxes'){
   let boxes=v;
   if(k==='diagram'){expAdd(box,'p',v[0],'example-node');boxes=v.slice(1);}
   const row=expAdd(box,'div','','example-boxes');boxes.forEach(x=>expAdd(row,'div',x));
  }else if(k==='bars'){
   const row=expAdd(box,'div','','example-chart');
   for(const [label,n] of v){
    const a=expAdd(row,'div','','example-bar-row');expAdd(a,'span',label);
    const bar=expAdd(a,'span','','example-meter');bar.style.setProperty('--width',(n/6*100)+'%');
    expAdd(a,'strong',String(n));
   }
  }else if(k==='pages'){
   const row=expAdd(box,'div','','example-boxes');
   for(const [label,n] of v){const a=expAdd(row,'div');expAdd(a,'strong','Atelier Word');expAdd(a,'p',label);expAdd(a,'p',n,'example-right');}
  }else if(k==='toc'){
   v.forEach(label=>expAdd(box,'p',label,'example-toc'));
  }else if(k==='recipePhoto'){
   const img=expAdd(box,'img','','example-recipe-photo');img.src=v[0];img.alt=v[1];
  }else if(k==='picture'){
   const img=expAdd(box,'img','',Array.isArray(v)?'seed-image':'example-img');img.src=Array.isArray(v)?v[0]:v;img.alt=Array.isArray(v)?v[1]:'Illustration d’une petite île sur un lac.';
  }else if(k==='footnote')expAdd(box,'p','1. '+v,'example-footnote');
  else if(k==='pagesLines'||k==='prices'){
   const pre=expAdd(box,'pre','','example-data');
   pre.textContent=k==='prices'?v.map(([item,amount])=>item.padEnd(12)+amount.padStart(6)+' CHF').join('\n'):v.join('\n');
  }else if(k==='columns'){
   const columns=expAdd(box,'div','','example-boxes');v.forEach(text=>expAdd(columns,'p',text));
  }else expAdd(box,'p',v,'example-'+k);
 }
}
// Each preview uses an excerpt from the actual exercise, not from the ribbon.
const gestesVisibles={
 atelier:{titre:'Changer la police du titre', indication:'Le titre passe d’Arial à Georgia et devient gras.', exemples:[
  ['Préparer son poste de travail','Arial, non gras','arial'],['Préparer son poste de travail','Georgia, gras','georgia']
 ]},
 recette:{titre:'Agrandir un titre et mettre un conseil en italique', indication:'Seul le titre grandit. Le conseil garde la taille du texte.', exemples:[
  ['La ratatouille','Titre de départ : 16 pt','size16'],['La ratatouille','Titre à obtenir : 24 pt','size24'],
  ['Tu peux la préparer à l’avance et la réchauffer plus tard.','Conseil à écrire en italique','italique']
 ]},
 poste:{titre:'Écrire un rappel de sécurité en rouge', indication:'Ce sont les lettres qui deviennent rouges, pas le fond.', exemples:[
  ['Attention : laisse le passage libre.','Phrase de départ','plain'],['Attention : laisse le passage libre.','Lettres rouges','red']
 ]},
 saisie:{titre:'Agrandir le titre et réduire la note', indication:'Le récit garde une taille intermédiaire : 13 pt.', exemples:[
  ['Mon premier jour à l’atelier','Titre : 18 pt, gras','size18'],
  ['Lundi matin, je commence mon stage dans un atelier de réparation de vélos.','Récit : 13 pt','plain'],
  ['Note : demain, je préparerai le matériel.','Note : 11 pt','small']
 ]},
 police:{titre:'Distinguer trois façons de faire ressortir une information', indication:'Change la couleur des lettres, ajoute une couleur derrière le texte ou trace un trait dessous.', exemples:[
  ['Atelier vélo : apprends à vérifier ton vélo','Lettres du titre : bleu','blue'],
  ['mardi à 14 h','Fond jaune : surlignage','mark'],
  ['à l’accueil','Soulignement simple','u'],
  ['avant lundi midi','Soulignement double','du']
 ]},
 bilan6:{titre:'Combiner les mises en forme dans une seule fiche', indication:'Des effets différents pour le titre, les durées, le conseil et le rappel.', exemples:[
  ['Choisir un apprentissage en Suisse','Titre : Georgia, gras, 20 pt','georgiaLarge'],
  ['trois ou quatre ans','Durée : surlignage jaune','mark'],
  ['Un stage d’orientation peut t’aider à voir si le métier te plaît.','Conseil : italique','italique'],
  ['Attention : ne transmets pas de document personnel qui n’est pas demandé.','Rappel : lettres rouges','red']
 ]}
};
function showGestesVisibles(before, sample){
 const block=document.createElement('section');
 block.className='gestes-visibles';
 expAdd(block,'h2',sample.titre);
 expAdd(block,'p',sample.indication,'muted');
 const list=expAdd(block,'div','','gestes-visibles-grid');
 for(const [texte,label,style] of sample.exemples){
  const fig=expAdd(list,'figure','','geste-carte');
  expAdd(fig,'figcaption',label);
  const e=expAdd(fig,'p','','geste-texte');
  expAdd(e,style==='mark'?'mark':style==='italique'?'em':'span',texte,'geste-'+style);
 }
 const aid=document.getElementById('aidGestureTools');
 if(aid)aid.append(block);else before.before(block);
}
function showExpected(id,checks,override){
 const root=document.getElementById('resultat-attendu'),model=override||expectedModels[id];
 if(!root||!model)return;
 const sample=Object.hasOwn(gestesVisibles,id)?gestesVisibles[id]:null;
 // Keep optional examples above the translation panel, not between the two final sections.
 document.querySelectorAll('.gestes-visibles').forEach(block=>block.remove());
 const translation=document.querySelector('details.comprendre');
 if(sample)showGestesVisibles(translation||root,sample);
 root.replaceChildren();root.open=false;
 const summary=expAdd(root,'summary','Voir le résultat attendu');
 root.ontoggle=()=>summary.textContent=root.open?'Masquer le résultat attendu':'Voir le résultat attendu';
 const content=expAdd(root,'div','','expected-content');
 const criteria=()=>{expAdd(content,'p','Points à vérifier','example-sub');
  const u=expAdd(content,'ul','','tasklist');checks.forEach(s=>expAdd(u,'li',s));};
 if(!sample)criteria();
 expAdd(content,'p','Exemple à comparer avec ton document Word','example-sub');
 expModel(expAdd(content,'div','','sheet expected-sheet'),model);
 if(sample)criteria();
 root.hidden=false;
}
if(document.body.dataset.expected)showExpected(document.body.dataset.expected,expectedChecks[document.body.dataset.expected]);

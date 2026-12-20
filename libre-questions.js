'use strict';
// Questions propres au parcours public d’entraînement. Les tests de l’espace
// enseignant ne sont ni importés ni reproduits ici.
const libreQuestions={
 'preparation-depart':[
  {q:'Tu as terminé ton travail. Que fais-tu pour le garder ?',o:['Je ferme sans enregistrer','J’enregistre le document','Je supprime le document'],a:1,e:'Enregistrer garde tes modifications dans le fichier.'},
  {q:'Sur Windows, quel programme montre tes dossiers et tes fichiers ?',o:['La calculatrice','Word','L’Explorateur de fichiers'],a:2,e:'L’Explorateur te permet de retrouver et de ranger tes fichiers.'},
  {q:'Que fait Ctrl + V ?',o:['Coller','Copier','Annuler'],a:0,e:'Ctrl + V colle ce que tu as copié ou coupé.'},
  {q:'Tu veux ouvrir un document Word déjà présent dans un dossier. Que fais-tu ?',o:['Je le mets à la corbeille','Je double-clique sur son nom','Je crée un dossier vide'],a:1,e:'Un double-clic ouvre généralement le document dans Word.'},
  {q:'Quel document peux-tu modifier dans Word ?',o:['Mon_texte.docx','Mon_image.jpg','Mon_son.mp3'],a:0,e:'.docx est le format habituel d’un document Word.'}
 ],
 'preparation-final':[
  {q:'Tu veux choisir une commande dans Word. Où cherches-tu les groupes de commandes ?',o:['Dans le dossier Téléchargements','Dans le ruban','Dans la Corbeille'],a:1,e:'Le ruban présente des groupes de commandes, organisés en onglets.'},
  {q:'Tu as un document dans le mauvais dossier. Tu veux le ranger sans faire une deuxième copie. Que fais-tu ?',o:['Je le déplace','Je le copie','Je change sa police'],a:0,e:'Déplacer change le dossier du fichier sans créer de copie supplémentaire.'},
  {q:'Tu supprimes un fichier d’essai personnel et tu veux le récupérer. Que vérifies-tu ?',o:['Le menu Police','La taille de la page','La Corbeille correspondant à son emplacement'],a:2,e:'Vérifie la Corbeille Windows pour un fichier local, ou la corbeille OneDrive pour un fichier en ligne.'},
  {q:'Tu veux lire la consigne du site pendant que tu écris dans Word. Quelle solution est pratique ?',o:['Fermer les deux fenêtres','Mettre les deux fenêtres côte à côte','Changer le nom du fichier'],a:1,e:'Deux fenêtres côte à côte permettent de voir la consigne et le document.'},
  {q:'Sur un autre ordinateur, tu veux retrouver un fichier enregistré dans ton OneDrive personnel. Que fais-tu ?',o:['Je me connecte au bon compte OneDrive','Je vide la Corbeille','Je cherche dans le ruban Word'],a:0,e:'Connecte-toi au compte où le fichier a été enregistré. Il faut que le transfert ait réussi.'}
 ],
 accueil:[
  {q:'Tu veux agrandir seulement les lettres d’un titre. Que changes-tu ?',o:['La taille de police','Le zoom de la fenêtre','Les marges de la page'],a:0,e:'La taille de police modifie les lettres elles-mêmes, contrairement au zoom.'},
  {q:'Tu veux que les lignes soient moins serrées. Quel réglage utilises-tu ?',o:['Orientation','Interligne','Nom du fichier'],a:1,e:'L’interligne règle l’espace entre les lignes.'},
  {q:'Tu veux numéroter les étapes d’une recette. Quelle commande choisis-tu ?',o:['Image','Soulignement','Numérotation'],a:2,e:'Numérotation crée une liste 1, 2, 3…'},
  {q:'Comment changer la couleur d’un seul mot ?',o:['Sélectionner le mot puis choisir la couleur de police','Colorer toute la page','Changer le zoom'],a:0,e:'Sélectionne d’abord le mot, puis applique la couleur de police.'},
  {q:'Tu veux placer un titre au milieu de la ligne. Quel alignement choisis-tu ?',o:['Aligner à gauche','Centrer','Aligner à droite'],a:1,e:'Centrer place le texte au milieu de la ligne.'}
 ],
 pages:[
  {q:'Tu veux créer une liste de jours et d’heures dans des cases. Quel objet utilises-tu ?',o:['Un tableau','Une photo','Un pied de page'],a:0,e:'Un tableau organise les informations en lignes et colonnes.'},
  {q:'Quel réglage change l’espace entre le texte et les bords de la feuille ?',o:['La couleur du texte','Les marges','Le zoom'],a:1,e:'Les marges délimitent la zone utilisable de la page.'},
  {q:'Tu veux agrandir une photo sans l’étirer. Quelle poignée utilises-tu ?',o:['Une poignée du côté','La barre de titre','Une poignée d’angle'],a:2,e:'Une poignée d’angle permet généralement de conserver les proportions.'},
  {q:'Tu veux enlever une partie de la photo sur le bord. Quelle commande cherches-tu ?',o:['Rogner','Copier','Justifier'],a:0,e:'Rogner masque une partie de l’image sur ses bords.'},
  {q:'Tu veux présenter des nombres et comparer des catégories. Quel élément est utile ?',o:['Un saut de page','Un graphique en colonnes','Un mot en italique'],a:1,e:'Un graphique en colonnes aide à comparer des valeurs.'}
 ],
 dossiers:[
  {q:'Sur toutes les pages, tu veux afficher « Mon dossier » en haut. Où l’écris-tu ?',o:['Dans l’en-tête','Dans une cellule','Dans le nom du fichier'],a:0,e:'L’en-tête peut contenir du texte répété en haut de chaque page.'},
  {q:'Tu as ajouté un chapitre après avoir créé le sommaire automatique. Quel geste faut-il faire ?',o:['Effacer les autres chapitres','Mettre à jour la table des matières','Réduire toutes les lettres'],a:1,e:'La mise à jour actualise les titres et les numéros de page du sommaire.'},
  {q:'Tu veux que le lecteur comprenne ce que montre une photo. Que peux-tu ajouter ?',o:['Un zoom','Une page vide','Une légende'],a:2,e:'La légende décrit ou identifie l’image.'},
  {q:'Tu veux donner une petite explication en bas de la page, liée à un mot du texte. Quel outil utilises-tu ?',o:['Insérer une note de bas de page','Mettre le mot en gras','Copier le document'],a:0,e:'La note de bas de page relie une explication au passage concerné.'},
  {q:'Tu veux aider Word à reconnaître un nouveau chapitre. Quel style appliques-tu au titre principal ?',o:['Normal','Titre 1','Sous-titre quelconque'],a:1,e:'Titre 1 structure le chapitre et permet au sommaire de le reprendre.'}
 ],
 pro:[
  {q:'Dans une lettre, quel élément annonce le sujet du message ?',o:['Le numéro de page','L’objet','Le zoom'],a:1,e:'L’objet indique rapidement au destinataire pourquoi tu écris.'},
  {q:'Tu as reçu un objet abîmé. Quel document est adapté ?',o:['Une lettre de réclamation','Une recette','Un tableau vide'],a:0,e:'Une réclamation sert à expliquer un problème et à demander une solution.'},
  {q:'Tu rédiges une candidature. Que vérifies-tu avant de l’envoyer ?',o:['Uniquement le zoom','Uniquement la couleur du bouton Word','Le nom du destinataire, le texte et les pièces jointes'],a:2,e:'Relis le document, vérifie le destinataire et ouvre les pièces jointes avant l’envoi.'},
  {q:'Tu veux joindre un CV PDF à un email dans Outlook. Quel geste fais-tu ?',o:['Tu ajoutes une pièce jointe et sélectionnes le PDF','Tu changes le nom du fichier Word en .pdf','Tu supprimes le document'],a:0,e:'Joins le véritable PDF après l’avoir exporté depuis Word.'},
  {q:'Tu donnes une estimation du prix d’un service. Quel document convient ?',o:['Une invitation','Une offre de prix','Une lettre d’excuse'],a:1,e:'Une offre de prix indique le service, les coûts et les conditions.'}
 ]
};

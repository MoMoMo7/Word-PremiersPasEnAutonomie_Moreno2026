'use strict';
const cheminsWord = {
 ruban:[null,["Accueil","Police"],["Accueil","Police","Gras"],["Accueil","Police","Boîte de dialogue"]],
 invitation:[["Accueil","Paragraphe","Centrer"],["Accueil","Paragraphe","Justifier"],["Accueil","Paragraphe","Aligner à gauche / à droite"]],
 interligne:["Paragraphe › Afficher tout (¶)","Paragraphe › Interligne","Paragraphe › Boîte de dialogue › Espacement après"],
 inventaire:["Paragraphe › Trier","Paragraphe › Puces","Paragraphe › Numérotation"],
 copie:[null,"Police › Effacer toutes les mises en forme",["Accueil","Police","Nom et taille de police"]],
 securite:[["Accueil","Paragraphe","Centrer"],"Paragraphe › Trame de fond","Paragraphe › Bordures extérieures"],
 affichage:[["Affichage","Afficher","Règle"],["Affichage","Affichages","Web / Page"],["Affichage","Zoom"]],
 plat:["Paragraphe › Centrer","Paragraphe › Puces","Paragraphe › Numérotation",["Insertion","Images","Cet appareil"],["Fichier","Enregistrer sous"]],

 poste: [
  'Paragraphe › Puces',
  'Paragraphe › Numérotation',
  null,
  'Paragraphe › Petite flèche du groupe › Espacement › Après',
  'Police › Couleur de police'
 ],
 saisie: [
  null, null, 'Police › Gras et Taille de police',
  'Paragraphe › Petite flèche du groupe › Espacement › Après',
  'Police › Taille de police'
 ],
 police: [
  'Police › Gras et Couleur de police',
  'Paragraphe › Petite flèche du groupe › Espacement › Après',
  'Police › Couleur de surbrillance du texte',
  'Police › Souligner › Flèche pour choisir le trait',
  null
 ],
 horaire: [
  ['Mise en page','Orientation','Paysage'],
  'Police › Gras et Taille de police',
  ['Insertion','Tableau','4 colonnes × 4 lignes'],
  ['Dernière cellule du tableau','Touche Tab'],
  null
 ],
 bilan6: [
  null, 'Police › Police, Gras et Taille de police',
  'Paragraphe › Petite flèche du groupe › Espacement › Après',
  'Paragraphe › Puces',
  'Paragraphe › Numérotation',
  'Police › Couleur de surbrillance du texte',
  'Police › Italique',
  'Police › Souligner › Flèche pour choisir le trait',
  'Police › Couleur de police',
  'Police › Taille de police',
  'Paragraphe › Centrer et Interligne',
  'Paragraphe › Bordures extérieures'
 ]
};
Object.assign(cheminsWord,{"tarif":[["Accueil","Police","Gras"],["Accueil","Paragraphe","Tabulations"],["Fichier","Enregistrer sous"]],"formulaire":[["Accueil","Police","Gras"],["Développeur","Contrôles","Case à cocher"],["Développeur","Contrôles","Sélecteur de date"],["Développeur","Contrôles","Liste déroulante / Propriétés"],["Fichier","Enregistrer sous"]],"anatomie-lettre":[["Mise en page","Marges","Marges personnalisées"],["Accueil","Paragraphe","Retrait / Alignement"],["Accueil","Police","Gras"],["Accueil","Paragraphe","Justifier"],["Accueil","Paragraphe","Retrait / Alignement"]],"offre-solaria":[["Mise en page","Marges","Marges personnalisées"],["Accueil","Paragraphe","Retrait / Alignement"],["Accueil","Police","Gras"],["Accueil","Paragraphe","Justifier"],["Fichier","Imprimer","Aperçu"]],"excuse":[["Mise en page","Marges","Marges personnalisées"],["Accueil","Paragraphe","Retrait / Alignement"],["Accueil","Police","Gras"],null,["Accueil","Paragraphe","Justifier"]],"lettre":[["Mise en page","Marges","Marges personnalisées"],["Accueil","Paragraphe","Retrait / Alignement"],["Accueil","Police","Gras"],null,["Accueil","Paragraphe","Justifier"]],"reclamation":[null,["Mise en page","Marges","Marges personnalisées"],["Accueil","Paragraphe","Retrait / Alignement"],null,["Accueil","Paragraphe","Justifier"]],"reponse":[null,["Mise en page","Marges","Marges personnalisées"],["Accueil","Paragraphe","Retrait / Alignement"],null,["Accueil","Paragraphe","Justifier"],["Fichier","Enregistrer sous","PDF"]]});
Object.assign(cheminsWord,{"mise-en-page":[["Mise en page","Taille","A4"],["Mise en page","Marges","Marges personnalisées"],["Mise en page","Orientation"],["Accueil","Paragraphe","Centrer"]],"horaire":[["Mise en page","Orientation","Paysage"],["Accueil","Police","Gras"],["Insertion","Tableau"],["Dernière cellule","Tab"],["Disposition du tableau","Insérer à droite"],null],"tableau":[["Disposition du tableau","Insérer au-dessus / Fusionner les cellules"],["Disposition du tableau","Alignement","Centrer"],["Création de tableau","Trame de fond"],["Création de tableau","Trame de fond"],["Création de tableau","Bordures","Toutes les bordures"],null],"semaine":[["Mise en page","Marges / Orientation"],["Insertion","Tableau","8 × 5"],null,["Disposition / Création de tableau","Alignement / Bordures"],null],"carte":[["Disposition du tableau","Propriétés","Ligne / Colonne"],["Propriétés du tableau","Cellule","Options"],null,["Insertion","Formes"],null],"neuf-cartes":[["Mise en page","Taille / Orientation / Marges"],["Insertion","Tableau","3 × 3"],["Propriétés du tableau","Options"],null,["Fichier","Imprimer"]],"schema":[["Insertion","Formes","Rectangle"],["Format de la forme","Taille"],["Insertion","Formes","Connecteurs"],["Format de la forme","Grouper"],null],"region":[["Insertion","Formes","Nuage"],["Insertion","Formes","Ellipse"],["Format de la forme","Remplissage de forme","Image"],["Insertion","Formes","Connecteurs"],["Format de la forme","Grouper"]],"image":[["Insertion","Images","Cet appareil"],["Format de l’image","Rogner"],["Format de l’image","Supprimer l’arrière-plan"],["Format de l’image","Habillage du texte","Carré"],null],"magazine":[["Accueil","Police"],["Insertion","Zone de texte"],["Insertion","Images"],["Dessin","Stylet"],null],"graphique":[["Insertion","Graphique","Histogramme"],null,["Création de graphique","Ajouter un élément graphique"],null],"sondage":[["Insertion","Graphique","Histogramme groupé"],null,["Création de graphique","Titre / Légende"],null],"graphique-personnel":[["Insertion","Tableau"],["Insertion","Graphique"],["Création de graphique","Titre / Légende"],null,["Fichier","Enregistrer sous"]]});
Object.assign(cheminsWord,{"dossier-iles":[["Mise en page","Taille / Orientation / Marges"],["Accueil","Police / Paragraphe"],["Insertion","Pages","Saut de page"],["Accueil","Paragraphe","Afficher tout (¶)"]],"pages":[["Insertion","En-tête","Vide (trois colonnes)"],["Insertion","Pied de page","Vide (trois colonnes)"],["Insertion","Numéro de page","Position actuelle"],null],"sommaire":[["Accueil","Styles","Titre 1"],["Insertion","Pages","Saut de page"],["Références","Table des matières","Table automatique"],["Références","Mettre à jour la table"]],"illustrer":[["Insertion","Images","Cet appareil"],["Références","Légendes","Insérer une légende"],null,["Références","Notes de bas de page","Insérer une note"],["Accueil","Police","Taille / Couleur"]],"table-illustrations":[["Insertion","Pages","Saut de page"],["Références","Légendes","Insérer une table des illustrations"],["Références","Légendes","Mettre à jour la table"],["Fichier","Imprimer","Aperçu"]],"colonnes":[["Accueil","Police / Paragraphe"],["Mise en page","Sauts de page","Saut de section continu"],["Mise en page","Numéros de ligne","Continu"],["Accueil","Paragraphe","Afficher tout (¶)"]],"bilingue":[["Accueil","Police"],["Mise en page","Sauts de page","Saut de section continu"],["Mise en page","Colonnes","Deux"],["Mise en page","Colonnes","Deux"],["Accueil","Paragraphe","Afficher tout (¶)"]],"amitie":[["Mise en page","Taille / Marges"],["Insertion","Pages","Saut de page"],["Insertion","En-tête / Pied de page / Numéro de page"],["Références","Table des matières"],["Insertion","Images / Références","Légendes"],["Références","Insérer une note de bas de page"],["Références","Insérer une table des illustrations"]]});
Object.assign(cheminsWord,{candidature:[['Accueil','Police','Gras et Taille de police'],null,['Fichier','Enregistrer sous'],['Fichier','Enregistrer sous / Enregistrer une copie','PDF'],null,null]});
function afficherCheminWord(parent, chemin) {
 if (!chemin) return;
 const box = document.createElement('span');
 box.className = 'word-path';
 const label = document.createElement('span');
 label.className = 'word-path-label';
 label.textContent = 'Chemin dans Word';
 const steps = document.createElement('strong');
 steps.textContent = chemin;
 box.append(label, steps);
 parent.append(box);
}

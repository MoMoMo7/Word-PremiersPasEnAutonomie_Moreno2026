'use strict';
// Stable, lesson-specific names. The physical source files and their links do not change.
const wordFilenames={
 "candidature":{"stems":["Activite_44_CV","Activite_44_Lettre_motivation"],"source":"CV_candidature_depart.docx"},
 "tarif":{"stems":["Activite_36_Tarif"]},
 "formulaire":{"stems":["Activite_37_Formulaire"]},
 "anatomie-lettre":{"stems":["Activite_38_Structure_lettre"],"source":"Structure_lettre_depart.docx"},
 "offre-solaria":{"stems":["Activite_39_Lettre_Solaria"],"source":"Solaria_lettre_depart.docx"},
 "excuse":{"stems":["Activite_40_Lettre_excuse"]},
 "lettre":{"stems":["Activite_41_Lettre_stage"]},
 "reclamation":{"stems":["Activite_42_Lettre_reclamation"]},
 "reponse":{"stems":["Activite_43_Reponse_reclamation"]},

 "atelier": {
  "stems": [
   "Activite_01_Fiche_atelier"
  ],
  "source": "Fiche_atelier_a_mettre_en_forme.docx"
 },
 "recette": {
  "stems": [
   "Activite_02_Ratatouille"
  ],
  "source": "Ratatouille_a_mettre_en_forme.docx"
 },
 "poste": {
  "stems": [
   "Activite_03_Poste_de_travail"
  ],
  "source": "Word2_Fiche2_Poste_de_travail.docx"
 },
 "saisie": {
  "stems": [
   "Activite_04_Recit_de_stage"
  ]
 },
 "police": {
  "stems": [
   "Activite_05_Annonce_atelier_velo"
  ],
  "source": "Activite_5_Annonce_Atelier_Velo.docx"
 },
 "ruban": {
  "stems": [
   "Activite_06_Repere_Word"
  ]
 },
 "invitation": {
  "stems": [
   "Activite_07_Invitation"
  ],
  "source": "Invitation_depart.docx"
 },
 "interligne": {
  "stems": [
   "Activite_08_Interligne"
  ],
  "source": "Interligne_depart.docx"
 },
 "inventaire": {
  "stems": [
   "Activite_09_Inventaire"
  ],
  "source": "Inventaire_depart.docx"
 },
 "copie": {
  "stems": [
   "Activite_10_Copier_coller"
  ],
  "source": "Copier_coller_depart.docx"
 },
 "securite": {
  "stems": [
   "Activite_11_Fiche_securite"
  ],
  "source": "Securite_depart.docx"
 },
 "affichage": {
  "stems": [
   "Activite_12_Affichage_Word"
  ],
  "source": "Affichage_depart.docx"
 },
 "bilan6": {
  "stems": [
   "Activite_13_Apprentissage_en_Suisse"
  ],
  "source": "Activite_6_Apprentissage_en_Suisse.docx"
 },
 "plat": {
  "stems": [
   "Activite_14_Recette_personnelle"
  ]
 },
 "horaire": {
  "stems": [
   "Activite_16_Horaire"
  ]
 },
 "tableau": {
  "stems": [
   "Activite_17_Horaire_lisible"
  ],
  "reuse": true
 },
 "carte": {
  "stems": [
   "Activite_19_Carte_de_visite"
  ]
 },
 "schema": {
  "stems": [
   "Activite_21_Schema"
  ]
 },
 "magazine": {
  "stems": [
   "Activite_24_Page_magazine"
  ]
 },
 "graphique": {
  "stems": [
   "Activite_25_Graphique"
  ]
 },
 "pages": {
  "stems": [
   "Activite_28_Dossier_iles_de_Suisse"
  ],
  "reuse": true,
  "sameFile": true
 },
 "sommaire": {
  "stems": [
   "Activite_28_Dossier_iles_de_Suisse"
  ],
  "reuse": true,
  "sameFile": true
 },
 "illustrer": {
  "stems": [
   "Activite_28_Dossier_iles_de_Suisse"
  ],
  "reuse": true,
  "sameFile": true
 },
 "colonnes": {
  "stems": [
   "Activite_33_Texte_a_annoter"
  ],
  "source": "Un_dessin_deux_regards_depart.docx"
 },
 "gras": {
  "stems": [
   "Aide_Titre_en_gras"
  ],
  "source": "Word_01_Titres.docx"
 },
 "mise-en-page": {
  "stems": [
   "Activite_15_Page_A4"
  ]
 },
 "semaine": {
  "stems": [
   "Activite_18_Emploi_du_temps"
  ]
 },
 "neuf-cartes": {
  "stems": [
   "Activite_20_Neuf_cartes"
  ]
 },
 "region": {
  "stems": [
   "Activite_22_Region_en_images"
  ]
 },
 "image": {
  "stems": [
   "Activite_23_Image_modifiee"
  ]
 },
 "sondage": {
  "stems": [
   "Activite_26_Sondage"
  ]
 },
 "graphique-personnel": {
  "stems": [
   "Activite_27_Graphique_personnel"
  ]
 },
 "dossier-iles": {
  "stems": [
   "Activite_28_Dossier_iles_de_Suisse"
  ],
  "source": "Iles_de_Suisse_depart.docx"
 },
 "table-illustrations": {
  "stems": [
   "Activite_28_Dossier_iles_de_Suisse"
  ],
  "reuse": true,
  "sameFile": true
 },
 "bilingue": {
  "stems": [
   "Activite_34_Texte_bilingue"
  ],
  "source": "Retrouver_son_calme_depart.docx"
 },
 "amitie": {
  "stems": [
   "Activite_35_Dossier_amitie"
  ],
  "source": "Amitie_depart.docx"
 }
};
const wordFilename=stem=>stem+'_PRENOM_N°COURS.docx';
const exampleWordFilename=stem=>stem+'_Lina_406004.docx';
const downloadFilename=source=>{
 const lesson=Object.values(wordFilenames).find(item=>item.source===source);
 return lesson?wordFilename(lesson.stems[0]):source;
};

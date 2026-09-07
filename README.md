# Acheter vs Louer

Comparateur acheter contre louer pour un duplex montréalais avec propriétaire occupant, contexte
québécois. Il répond à une situation précise plutôt qu'au cas général : un ménage qui loue déjà un
des deux logements peut il acheter l'immeuble, déménager dans l'autre logement, et mettre en
location celui qu'il occupe aujourd'hui. Le logement à louer est donc celui que le ménage habite,
ce qui rend l'estimation du loyer marchand vérifiable plutôt qu'hypothétique.

**En ligne : https://iouattarabalde.github.io/acheter-vs-louer/**

## Fonctionnement

Trois portes, dans cet ordre. Un scénario ne gagne que si les trois passent, et le bandeau du haut
les montre avant tout graphique.

1. **Le comptant est il là.** Liquidités requises à la signature contre liquidités réellement
   mobilisables, enveloppe par enveloppe. C'est la barrière la plus contraignante et la plupart des
   calculateurs l'ignorent.
2. **Est ce que ça qualifie.** ABD et ATD au taux de résistance, avec les deux méthodes de
   traitement du revenu locatif affichées côte à côte, parce que l'écart entre elles est décisif ici.
3. **Est ce que c'est avantageux.** Patrimoine net acheter contre louer à l'horizon choisi. Si la
   porte 1 ou 2 échoue, ce verdict reste visible mais grisé, avec ce qui bloque et de combien.

Cinq vues dans l'espace de travail : Aperçu (les deux courbes de patrimoine net et leur croisement),
Sensibilité (grille à deux axes sélectionnables), Mensuel (ligne par ligne, achat contre location),
Qualification (le détail des ratios), Scénarios (jusqu'à quatre configurations épinglées et comparées).

## Mes chiffres

**Aucun solde, aucun revenu et aucune dette ne vit dans la source.** Ce dépôt est public, donc
`index.html` part avec des enveloppes à zéro et des revenus ronds qui ne décrivent personne. Les
vrais chiffres se chargent par le panneau **Mes chiffres**, en bas du rail de saisie :

- **Exporter** écrit un `mes-chiffres.json` avec tous les champs, les neuf enveloppes, leurs cases
  cochées et les bascules.

### La mise de fonds est un pourcentage

Le curseur va de 5 % à 20 % du prix, et il n'y a pas de champ en dollars. C'est le pourcentage qui
pilote le rapport prêt valeur, donc la bande de prime SCHL, donc le capital emprunté : le saisir en
dollars obligeait à refaire la division de tête à chaque changement de prix. L'équivalent en dollars
s'affiche à côté, et le curseur suit le prix tout seul.

Deux repères sur la piste. Le **plancher 5/10** est marqué en or, avec un bouton qui y saute
directement : sur un prix au dessus de 500 000 $ ce plancher est supérieur à 5 %, donc le bas du
curseur descend légitimement sous le minimum légal, et l'outil le signale au lieu de l'interdire.
La **borne haute à 20 %** est le seuil où la prime SCHL disparaît.
- **Importer** relit ce fichier et repeuple l'outil.

Garde ce fichier hors du dépôt. Le `.gitignore` bloque déjà `mes-chiffres.json` et `*.local.json`,
mais la responsabilité reste la tienne. Le fichier ne part sur aucun serveur, la lecture se fait
entièrement dans le navigateur.

Comme l'outil n'utilise ni `localStorage` ni cookie, rien n'est conservé entre deux visites : il
faut recharger le JSON à chaque ouverture. C'est le prix de ne rien laisser traîner, et c'est
délibéré.

## Hypothèses de calcul

Les projections sont indicatives. Elles ne remplacent ni un courtier hypothécaire ni un comptable.
Tout ce qui suit est modifiable dans l'interface, la colonne de droite dit où.

| Hypothèse | Valeur encodée | Source et date | Où la changer |
|---|---|---|---|
| Mise de fonds | curseur de 5 % à 20 % du prix, jamais un montant en dollars | choix d'interface | curseur Mise de fonds |
| Plancher de mise de fonds | 5 % sur les premiers 500 000 $, 10 % au delà | Règle propriétaire occupant, 1 à 2 logements | calculé, marqué sur le curseur |
| Prime SCHL | 0,60 % à 4,00 % selon le rapport prêt valeur, aucune prime à 80 % ou moins | Barème SCHL 2026, 1 à 2 logements | `SCHL_BANDS` |
| Surprime amortissement 30 ans | 0,20 % sur prêt assuré | SCHL, amortissement prolongé | `SCHL_AMORT_SURCHARGE` |
| TVQ sur la prime | 9,975 %, payable comptant, non finançable | Revenu Québec 2026 | `QST` |
| Droits de mutation | 0,5 % / 1 % / 1,5 % / 2 % / 2,5 % / 3,5 % / 4 % aux bornes 62 900, 315 000, 552 300, 1 104 700, 2 136 500, 3 113 000 $ | Ville de Montréal, barème 2026 | accordéon Droits de mutation |
| Base des droits de mutation | la plus élevée du prix payé et de l'évaluation multipliée par le facteur comparatif (1,00 en 2026) | Ville de Montréal | champ Facteur comparatif |
| Amortissement | composition semi annuelle, taux mensuel = (1 + i/2)^(1/6) − 1 | Convention canadienne | `monthlyRate()` |
| Taux de résistance | le plus élevé de 5,25 % et du taux contractuel plus 2 % | Ligne directrice B-20 | champ Plancher de résistance |
| Seuils ABD et ATD | 39 % et 44 % | Pratique des prêteurs de catégorie A | accordéon Qualification |
| Revenu locatif, méthode ajout | 50 % des loyers bruts ajoutés au revenu | Varie selon l'institution | champ Méthode ajout |
| Revenu locatif, méthode compensation | 80 % des loyers bruts soustraits du coût de logement | Varie selon l'institution | champ Méthode compens. |
| Paliers d'imposition fédéraux | 14 / 20,5 / 26 / 29 / 33 % aux bornes 58 523, 117 045, 181 440, 258 482 $ | ARC, indexation 2,0 % pour 2026 | `FED_2026` |
| Paliers d'imposition du Québec | 14 / 19 / 24 / 25,75 % aux bornes 54 345, 108 680, 132 245 $ | Finances Québec, indexation 2,05 % pour 2026 | `QC_2026` |
| Abattement du Québec | 16,5 % de l'impôt fédéral | Régime fiscal québécois | `QC_ABATEMENT` |
| Taux marginal du ménage | dérivé des deux barèmes ci dessus, 36,12 % sur les revenus par défaut | calculé | champ Taux marginal, vide pour auto |
| Inclusion du gain en capital | 50 % | Régime fédéral et québécois | `CAP_GAIN_INCL` |
| Gain en capital à la revente | imposable sur la part locative seulement, l'exemption de résidence principale ne couvre que la part occupée | Différence importante entre un duplex et une unifamiliale | champ Part locative |
| Déduction pour amortissement | désactivée par défaut | Récupération pleinement imposable à la revente | accordéon Sortie |
| Indexation TAL | 2,5 % | Estimation, le TAL publie ses taux chaque année | champ Indexation TAL |
| Règle du 5 % | 1 % entretien plus 1 % taxes plus 3 % coût d'opportunité | Ben Felix, PWL Capital | repère secondaire, pas un verdict |
| Taux directeur | récupéré en direct auprès de la Banque du Canada, repli sur la valeur saisie | API Valet, série V39079 | champ Taux directeur BdC |

### Ce que le taux de la Banque du Canada pilote

Rien. Il est affiché avec sa date comme repère contextuel, à côté du champ de taux hypothécaire
qui reste saisi à la main. Le taux directeur n'est pas un taux hypothécaire : les fixes 5 ans
suivent l'obligation 5 ans du Canada, pas le taux à un jour. Faire dépendre le modèle d'une
corrélation qui n'existe pas produirait un chiffre faux avec l'air d'être à jour.

### Les trois hypothèses qui font vraiment basculer le résultat

**La discipline d'investissement**, dans l'accordéon Côté location. À 100 %, le locataire investit
réellement chaque dollar d'écart, tous les mois, sans y toucher. C'est l'hypothèse la plus fragile
de toute comparaison acheter contre louer, et c'est celle qui décide du gagnant : sur un jeu de
chiffres réaliste, passer de 100 % à 50 % de discipline suffit à faire basculer un avantage de
plus de 100 000 $ en faveur de la location vers un avantage comparable en faveur de l'achat.

**Le choc de loyer**, sur l'écran principal, délibérément pas enfoui dans un accordéon. Un loyer
sous le marché est un avantage réel et fragile. L'outil affiche en continu le loyer payé en
pourcentage du loyer marchand estimé, ce qui quantifie honnêtement ce que la location fait gagner
aujourd'hui. Le choc modélise la disparition de cet avantage à l'année de ton choix, par reprise
de logement, travaux majeurs ou vente qui force un déménagement.

**La part locative**, à 45 % par défaut et **à valider par mesure**. Quand le logement occupé est
le plus grand des deux, la part locative descend sous 50 %, et l'aire d'étages totale du rôle ne
suffit pas à trancher. Cette part tire dans deux sens contraires : plus basse, elle réduit les
déductions annuelles, et elle réduit le gain en capital imposable à la revente. L'outil affiche un
rappel à côté du champ pour que la valeur soit mesurée avant toute décision réelle.

## Notes techniques

Un seul fichier `index.html`, HTML, CSS et JS inclus. Aucun bundler, aucune étape de build. Ouvrir
le fichier localement suffit, à ceci près que `vendor/chart.umd.min.js` ne se charge pas en
`file://` dans tous les navigateurs. Le cas est géré : si Chart.js manque, le graphique affiche un
message et le reste de l'outil, les trois verdicts compris, continue de fonctionner. Pour un test
local complet, servir le dossier en HTTP.

Chart.js 4.4.1 est inclus dans `vendor/` (licence MIT, bannière d'origine conservée), copié tel
quel depuis le dépôt `simulateur-retraite`. Aucun CDN. La grille de sensibilité est en CSS pur :
Chart.js 4 n'a pas de contrôleur matrice, et introduire une seconde librairie de graphiques pour
une heatmap n'en valait pas le prix.

Aucun `localStorage`, aucun `sessionStorage`, aucun cookie. Tout l'état vit en mémoire et
disparaît au rechargement, voir **Mes chiffres** plus haut.

**Aucune donnée du ménage ne quitte le navigateur.** Le seul appel réseau sortant est la
récupération du taux directeur auprès de la Banque du Canada, qui n'envoie rien et échoue
silencieusement vers la valeur saisie à la main. Seule autre dépendance externe : Google Fonts,
avec repli sur les polices système.

## Historique

Cet outil **remplace** deux outils antérieurs, tous deux déployés à l'origine sur Netlify Drop et
disparus avec lui :

- `planificateur.html`, à deux onglets, retraite et louer contre acheter.
- `calculatrice.html` / `amortization.html`, acheter contre louer, taux directeur en direct, tables
  d'impôt du Québec, indexation TAL, règle du 5 %.

Leurs fonctions utiles sont reprises ici : récupération en direct du taux de la Banque du Canada
avec repli manuel, dérivation du taux marginal à partir des barèmes québécois et fédéraux plutôt
que saisie à la main, indexation TAL, règle du 5 %.

**Question de l'onglet retraite, réglée.** La source de `planificateur.html` n'existe plus, donc le
maintenir en vie n'était pas exécutable. `simulateur-retraite` couvre la retraite plus loin que ne
le faisait un onglet parmi deux : Freedom Number, huit milestones dont Coast FIRE, leviers de
sensibilité et quatre scénarios de contribution comparés. Rien à porter, `planificateur.html` est
retiré sans perte.

**Correction apportée au cahier des charges.** Les bornes de droits de mutation fournies au départ
(58 900, 294 600, 500 000, 1 000 000, 2 000 000 $) étaient périmées. Le barème 2026 de la Ville de
Montréal utilise 62 900, 315 000, 552 300, 1 104 700, 2 136 500 et 3 113 000 $, avec un palier à
3,5 % que l'ancienne table n'avait pas. Sur un prix de 800 000 $ l'écart est de 384 $, en faveur de
l'acheteur. Les bornes restent modifiables, elles sont indexées chaque année.

v1, septembre 2026.

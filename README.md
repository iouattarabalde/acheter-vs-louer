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

Six vues dans l'espace de travail : Aperçu (les deux courbes de patrimoine net et leur croisement),
Sensibilité (grille à deux axes sélectionnables), Mensuel (ligne par ligne, achat contre location),
Qualification (le détail des ratios), **Retraite** (voir plus bas), Scénarios (jusqu'à quatre
configurations épinglées et comparées).

## La vue Retraite

Le patrimoine net répond mal à la question « quelle retraite ». Une équité immobilière ne se mange
pas, et surtout **la PSV et le SRG sont testés sur le revenu** : le locataire qui décaisse ses REER
déclenche la récupération et perd le SRG, tandis que le propriétaire d'un duplex payé garde un
revenu imposable bas. Aucune calculatrice bancaire ne montre cette asymétrie.

La vue compare donc trois scénarios plutôt que deux, et les rend en **dollars par mois qu'on peut
réellement dépenser** plutôt qu'en patrimoine :

1. **Louer** — portefeuille liquide, loyer indexé à vie.
2. **Acheter et garder** — le duplex devient une rente : logement quasi gratuit une fois
   l'hypothèque éteinte, plus un loyer perçu indexé, plus un revenu imposable bas.
3. **Acheter et vendre à l'arrêt de travail** — l'équité se convertit en portefeuille, mais le
   ménage redevient locataire. Le gain en capital n'est imposable que sur la part locative.

Deux réponses sortent du même simulateur, la seconde étant l'inverse de la première : le **revenu
net mensuel soutenable** jusqu'à l'âge de fin, et l'**âge le plus hâtif** où une cible de dépenses
tient. Le décaissement résout chaque année le retrait qui finance les dépenses après impôt, par
bissection, puisque l'impôt dépend du retrait qui dépend de l'impôt.

Il est délibérément séparé de `compute()` et n'est exécuté que par son onglet : la grille de
sensibilité appelle `compute()` 49 fois et n'a pas à payer trois scénarios de décaissement.

Deux résultats méritent d'être lus attentivement plutôt que supposés. Le revenu locatif d'un duplex
gardé est **permanent et imposable**, ce qui est excellent pour la trésorerie mais maintient le
ménage au dessus du seuil du SRG ; et garder l'immeuble immobilise une valeur qui ne finance aucune
dépense. L'outil ne tranche pas d'avance entre les trois.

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
| Prix maximum assurable | 1 500 000 $, à partir duquel 20 % de mise de fonds sont exigés | Ministère des Finances du Canada, 15 décembre 2024 | `INSURED_MAX_PRICE` |
| Prime SCHL | 0,60 % à 4,00 % selon le rapport prêt valeur, aucune prime à 80 % ou moins | Barème SCHL 2026, 1 à 2 logements | `SCHL_BANDS` |
| Surprime amortissement 30 ans | 0,20 % sur prêt assuré | SCHL, amortissement prolongé | `SCHL_AMORT_SURCHARGE` |
| TVQ sur la prime | 9,975 %, payable comptant, non finançable | Revenu Québec 2026 | `QST` |
| Droits de mutation | 0,5 % / 1 % / 1,5 % / 2 % / 2,5 % / 3,5 % / 4 % aux bornes 62 900, 315 000, 552 300, 1 104 700, 2 136 500, 3 113 000 $ | Ville de Montréal, barème 2026 | accordéon Droits de mutation |
| Base des droits de mutation | la plus élevée du prix payé et de l'évaluation multipliée par le facteur comparatif (1,00 en 2026) | Ville de Montréal | champ Facteur comparatif |
| Amortissement | composition semi annuelle, taux périodique = (1 + i/2)^(2/f) − 1 | Convention canadienne | `periodicRate()` |
| Terme | 5 ans par défaut. **Ne pilote rien** : un seul taux court sur toute la projection. Il sert à lire le solde au renouvellement et les intérêts du terme | choix de modèle, voir plus bas | champ Terme |
| Fréquence de versement | mensuelle par défaut. L'accéléré divise le versement mensuel par 2 aux deux semaines, par 4 à la semaine, et le prélève 26 ou 52 fois : **treize versements mois par an** | Pratique des prêteurs canadiens | champ Fréquence |
| Qualification et fréquence | l'ABD et l'ATD se calculent toujours sur l'**équivalent mensuel**, jamais sur un versement accéléré | Pratique des prêteurs | non modifiable, c'est la règle |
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
| RRQ | montant estimé saisi à la main, indexé ensuite | Relevé de participation, Retraite Québec | champs RRQ estimé A et B |
| PSV | 740 $ par mois et par personne, **valeur approximative à confirmer** | Service Canada, indexée trimestriellement | champ PSV par personne |
| Récupération de la PSV | 15 % du revenu net au delà de 93 500 $, **calculée par personne** et non sur le revenu du ménage | Impôt de récupération de la SV | champs Seuil et Taux de récupération |
| SRG | 640 $ par mois et par personne au maximum, réduit de 50 % du revenu combiné au delà de 5 000 $, **non imposable** | Service Canada, **valeurs approximatives à confirmer** | section Retraite et prestations |
| Impôt à la retraite | barème réel plutôt que taux marginal, montant personnel de base (16 452 $ fédéral, 18 952 $ Québec) traité en crédit non remboursable au taux du premier palier. **Paliers et montants indexés à l'inflation chaque année** | ARC et Revenu Québec, 2026 | champs Montant personnel féd. et Qc |
| Retraits minimums du FERR | facteurs prescrits à partir de 71 ans, 1/(90 − âge) avant | `FERR_MIN` | champ Minimums FERR à |
| Ordre de décaissement | non enregistré d'abord par défaut, enregistré ensuite | choix de modèle, c'est un levier | bascule Décaisser l'enregistré en premier |

### Ce que le taux de la Banque du Canada pilote

Rien. Il est affiché avec sa date comme repère contextuel, à côté du champ de taux hypothécaire
qui reste saisi à la main. Le taux directeur n'est pas un taux hypothécaire : les fixes 5 ans
suivent l'obligation 5 ans du Canada, pas le taux à un jour. Faire dépendre le modèle d'une
corrélation qui n'existe pas produirait un chiffre faux avec l'air d'être à jour.

### Ce que le terme pilote

Rien non plus, et pour la même raison que le taux directeur. On ne sait pas à quel taux le prêt se
renouvellera dans cinq ans, et faire semblant de le savoir produirait un chiffre faux avec l'air
d'être précis. Le terme sert donc à **rapporter** : le solde au renouvellement et les intérêts payés
sur le terme, comme le font l'ACFC et RBC. L'outil dit explicitement que ce solde se renouvellera à
un taux inconnu aujourd'hui.

La fréquence de versement, elle, pilote réellement le modèle. Un versement accéléré fait débourser
treize versements mois par an, ce qui change la sortie de trésorerie, donc l'écart investi, donc
l'année de croisement. L'afficher en décoration pendant que la projection reste mensuelle aurait été
malhonnête. L'outil affiche aussi la **sortie annuelle supplémentaire** à côté de l'économie
d'intérêts : l'économie vient de ce déboursé, pas d'une remise du prêteur.

### Les montants de prestations sont à confirmer

Les valeurs par défaut de PSV, de SRG et du seuil de récupération sont **approximatives**. Elles sont toutes indexées, elles vivent toutes dans la section
« Retraite et prestations », et aucune n'est codée en dur hors d'un champ modifiable. Elles sont à
confirmer auprès de **Retraite Québec** et de **Service Canada** avant toute décision réelle.

Deux simplifications assumées dans le décaissement : les deux tests de revenu utilisent le revenu
imposable hors PSV et hors SRG, ce qui évite un second point fixe ; et les crédits d'âge et pour
revenu de pension ne sont pas modélisés, ce qui surestime légèrement l'impôt des trois scénarios de
la même façon.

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

## Ce que les calculatrices bancaires ont appris à celle ci

Six calculatrices ont servi de référence de simplicité : RBC, Desjardins, la Banque Nationale
(versements, puis acheter ou louer) et l'ACFC. Ce qui a été repris :

- **le verdict en une phrase**, avec l'année de croisement en clair dans la troisième porte, plutôt
  qu'une ligne grise au dessus du graphique (Banque Nationale) ;
- **le versement mensuel et le récapitulatif du prêt** en bande permanente, avec les intérêts du
  terme et les intérêts totaux, qui étaient calculés puis jetés (RBC) ;
- **le tableau mensuel dont les deux colonnes se totalisent au même montant**, grâce à une ligne
  d'épargne côté location (Banque Nationale). L'outil va plus loin en isolant la part que la
  discipline laisse filer, au lieu de la supposer nulle ;
- **la valeur nette à plusieurs horizons** avec le pot de départ nommé (Banque Nationale) ;
- **l'équivalent dans l'autre unité sous chaque champ** : un pourcentage donne des dollars, des
  dollars donnent un pourcentage (Banque Nationale) ;
- **le solde au renouvellement** et la phrase de synthèse (ACFC) ;
- **les sections nommées avec un reset propre à chacune**, au lieu d'un seul accordéon de trente
  champs (Banque Nationale) ;
- **le rail repliable** une fois les chiffres saisis (le « Modifier les détails » de RBC).

Ce qui a été écarté volontairement : aucune des six ne montre les droits de mutation, la TVQ sur la
prime SCHL ni les frais de clôture dans son verdict, alors que c'est la porte 1 de cet outil ; la
Banque Nationale annonce une économie d'intérêts sur le versement accéléré sans dire qu'on débourse
un treizième versement par an ; et ces outils sont des entonnoirs de vente, une partie de leur
simplicité en découle.

## Notes techniques

Un seul fichier `index.html`, HTML, CSS et JS inclus. Aucun bundler, aucune étape de build. Ouvrir
le fichier localement suffit, à ceci près que `vendor/chart.umd.min.js` ne se charge pas en
`file://` dans tous les navigateurs. Le cas est géré : si Chart.js manque, le graphique affiche un
message et le reste de l'outil, les trois verdicts compris, continue de fonctionner. Pour un test
local complet, servir le dossier en HTTP. `node --test` vérifie le modèle avec les valeurs par défaut
de la page.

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

**Question de l'onglet retraite, rouverte puis précisée.** La source de `planificateur.html`
n'existe plus, donc le maintenir en vie n'était pas exécutable, et `simulateur-retraite` couvre la
retraite plus loin que ne le faisait un onglet parmi deux : Freedom Number, huit milestones dont
Coast FIRE, leviers de sensibilité et quatre scénarios de contribution comparés.

La frontière tient toujours, mais elle se précise. `simulateur-retraite` répond à « **quand puis je
arrêter, vu mon épargne** ». Cet outil répond à « **est ce que l'arbitrage acheter contre louer
change cette réponse** ». La seconde question vit dans la bifurcation et ne peut pas être déléguée :
c'est pour ça que la vue Retraite existe ici, et qu'elle compare trois scénarios de logement au lieu
de projeter un seul plan d'épargne.

**Correction apportée au cahier des charges.** Les bornes de droits de mutation fournies au départ
(58 900, 294 600, 500 000, 1 000 000, 2 000 000 $) étaient périmées. Le barème 2026 de la Ville de
Montréal utilise 62 900, 315 000, 552 300, 1 104 700, 2 136 500 et 3 113 000 $, avec un palier à
3,5 % que l'ancienne table n'avait pas. Sur un prix de 800 000 $ l'écart est de 384 $, en faveur de
l'acheteur. Les bornes restent modifiables, elles sont indexées chaque année.

v2, septembre 2026.

# FutbolPlan · Revisió funcional v0.2

**Eina A01 — Planificador anual de temporada** · 26 de desembre de 2026

Document de seguiment de les millores derivades de la primera prova de la web. L'objectiu és que una persona entrenadora pugui configurar, emplenar i interpretar una planificació sense haver de conèixer prèviament l'estructura del fitxer.

## Decisions de disseny

| Àmbit | Revisió incorporada | Criteri de comprovació |
|---|---|---|
| Horaris | Hora d'inici i finalització; durada calculada per dia. | 17.30–19.00 = 90 min; horari invàlid impedeix regenerar. |
| Continguts | Tres sistemes de registre explícits: minuts, presència X i prioritat P/S. | Una marca no es confon amb un minut ni amb una part. |
| Orientacions | Recomanacions obertes per etapa i blocs personalitzables; cap prescripció de càrrega. | No es modifica el projecte en consultar-les. |
| Cicles | Definicions, exemple de límits acumulats i diagrama de temporada, macrocicles, mesocicles i microcicles. | Cada setmana obre el calendari; els límits són consecutius i cobreixen la temporada. |
| Calendari | Registre únic d'activitats, parts i continguts previstos/reals. | Un festiu no suma; el contingut registrat apareix en la graella. |
| Graella anual | Vista de sessions editable i setmanal agregada; unitats explícites i filtres per període. | Modificar una casella actualitza el mateix registre del calendari. |
| Gràfics | Hores/minuts/percentatge només en mode temporal; freqüència en mode de marques. | No es confonen sessions amb percentatge de temps. |
| Guia | Explicacions pas a pas en català i castellà, exemples de registre i fonts. | L'usuari pot començar sense instruccions externes. |
| Descàrregues | Planificació pròpia, plantilla buida configurada, exemple emplenat independent i previsualització de l'exemple. | L'exemple no substitueix el projecte de l'usuari mentre la pàgina està oberta. |
| Mòbil | Horaris amb controls tàctils, navegació compacta i graelles amb desplaçament horitzontal. | Sense desbordament horitzontal general a 390 px en la prova. |

## Com emplenar la planificació

1. Configura equip, categoria, inici i final de temporada. Selecciona els dies i les hores d'inici i final; genera el calendari.
2. Personalitza els blocs i els seus continguts opcionals. Tria el sistema de registre abans d'introduir les dades. Canviar-lo demana confirmació i elimina els valors de registre anteriors.
3. Organitza els cicles. En aquest recurs un microcicle correspon a una setmana natural. Un mesocicle agrupa diversos microcicles amb una intenció; un macrocicle agrupa mesocicles. Els límits 4, 8 i 11 signifiquen tres blocs de quatre, quatre i tres setmanes. No són durades obligatòries.
4. Obre una setmana al calendari i desplega «Parts i continguts». Marca festius, anul·lacions i activitats extraordinàries. Quan realitzis una sessió, registra també la durada, les parts i els continguts reals.
5. Consulta la graella. En mode minuts, 20 = 20 minuts; en mode presència X = una sessió amb el bloc; P/S = principal/secundari (el recompte suma sessions amb el bloc). La vista setmanal agrega les sessions actives; la vista per sessions es pot editar. Totes dues parteixen dels mateixos registres.
6. Interpreta els gràfics amb el filtre de període i registre. Els minuts de les parts (activació, part principal, tornada a la calma) i els minuts assignats als blocs són dues perspectives del mateix entrenament, i no es poden sumar entre elles. Una sessió de 60 min pot tenir 10 + 45 + 5 min per parts i 20 + 25 + 15 min per continguts. Les marques dels blocs poden coincidir en la mateixa sessió.
7. Desa el projecte en JSON per recuperar-lo a la web; l'Excel no se sincronitza automàticament. La plantilla buida manté calendari, blocs i configuració, però esborra els registres de treball. A l'Excel edita Calendari i consulta Resum i Graella anual. Per afegir dates o blocs nous, torna a exportar des de la web.

## Model de mostra

Temporada fictícia benjamí S9, 6/9/2027–28/5/2028. Dimarts 17.30–18.45 (75 min) i dijous 17.30–18.30 (60 min). 38 setmanes, 69 sessions actives, 77,5 hores, 33 partits ficticis, 8 sessions registrades com a realitzades. Inclou pauses fictícies, continguts específics i distribucions de temps variables. No representa cap club real ni un currículum validat. Els exemples CAT i CAST es generen al navegador.

## Fonamentació i límits

Les orientacions per categoria són elaboració pròpia a partir del marc educatiu FIFA Grassroots i la literatura general de desenvolupament esportiu juvenil. Els hàbits i les rutines s'expliciten especialment a les primeres edats; actitud i valors són transversals. El treball físic pot augmentar en especificitat i exigència segons desenvolupament individual, experiència, descans i context, no només edat cronològica. No es fixen percentatges ni càrregues físiques automàtiques.

- De León Arpón, M. (2005). *Planificación de la preparación física en el fútbol base: Una perspectiva integral*. Wanceulen.
- Torrijo Navarro, J. J. (2004, 26 de juny). *Planificación y periodización del entrenamiento en un equipo base*. Programa de Formació Permanent, Generalitat Valenciana.
- FIFA. (s. f.). *Grassroots*. Manual de futbol base aportat al projecte.
- National Strength and Conditioning Association. (s. f.). [Hierarchical structure of periodization cycles](https://dxpprod.nsca.com/education/articles/kinetic-select/hierarchical-structure-of-periodization-cycles/). Marc general de cicles, no prescripció per al futbol base.
- Bergeron, M. F., Mountjoy, M., Armstrong, N., Chia, M., Côté, J., Emery, C. A., Faigenbaum, A., Hall, G., Jr., Kriemler, S., Léglise, M., Malina, R. M., Pensgaard, A. M., Sanchez, A., Soligard, T., Sundgot-Borgen, J., van Mechelen, W., Weissensteiner, J. R., & Engebretsen, L. (2015). International Olympic Committee consensus statement on youth athletic development. *British Journal of Sports Medicine, 49*(13), 843–851. https://doi.org/10.1136/bjsports-2015-094962
- Referències instrumentals: Fútbol Sesión, *Plantilla de planificación de temporada*; captura de Scribd, *Plantilla macro en blanco*. Disseny propi, no reproducció de les plantilles.

## Validació tècnica i pendents

Proves locals en Chromium: 76 sessions amb 60 min per dia, canvi a 95 hores en augmentar dimarts a 90 min; 38 microcicles; propagació de 20 min i de X del calendari a la graella; previsualització i restauració del projecte; descàrrega dels exemples CAT/CAST i plantilla; estructura XML dels Excel i dos gràfics natius. Compatibilitat final amb Excel d'escriptori, iOS i Android pendent de validació real. L'Excel conserva l'hora inicial i els minuts editables; el càlcul inici/final és de la web. Els continguts específics continuen sent etiquetes i els recomptes es fan per blocs. No hi ha sincronització Excel → web ni comptadors remots.

La propera fase és la validació de l'eina publicada i, posteriorment, Firebase per comptabilitzar visites i descàrregues sense enviar contingut de les planificacions, amb accés privat a estadístiques i revisió de privacitat.

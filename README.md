# FutbolPlan · A01 — Planificador de temporada

Prototip v0.2 de l'aplicació web independent per al futbol formatiu. Interfície català/castellà, adaptada a mòbil i ordinador. Elaboració pròpia.

## Ús
Obre `index.html` al navegador amb els altres tres fitxers a la mateixa carpeta, o publica la carpeta com a web estàtica. No necessita servidor d'aplicació, llibreries externes ni compte d'usuari.

1. Configura les dates i els dies reals d'entrenament i l’hora d’inici i finalització. Els dos dies per defecte són un exemple, no una prescripció.
2. Personalitza els blocs, colors i continguts. Selecciona minuts, presència (X) o prioritat (P/S).
3. Ajusta els mesocicles i macrocicles. Valida els límits i consulta el diagrama interactiu.
4. Registra entrenaments, partits i incidències. Edita les parts de sessió i els continguts previstos/reals.
5. Consulta la graella i els gràfics. La vista detallada per sessions es pot editar.
6. Exporta la teva planificació, la plantilla buida o un exemple emplenat, o desa un JSON local i importa'l quan vulguis reprendre el projecte.

## Publicació a GitHub Pages
Crea un repositori nou (nom suggerit: `futbolplan`). Puja els quatre fitxers `index.html`, `style.css`, `app.js`, `xlsx.js` i aquest README a l'arrel de la branca main. Settings > Pages > Deploy from a branch > main / (root). No hi ha secrets ni claus. Verifica la web publicada des de mòbil i ordinador.

## Abast i pendents
- Els gràfics d'Excel són natius, basats en fórmules SUMIFS/COUNTIFS. El filtre de mesocicle i registre es troba al resum; les files del calendari tenen autofiltres. Recalcular en obrir. Compatibilitat final amb Excel d'escriptori, Sheets i LibreOffice pendent.
- Els continguts específics es registren com a etiquetes; els minuts i gràfics es computen per blocs. No hi ha sincronització Excel → web. El JSON permet recuperar el projecte.
- Els cicles inicials de 4 setmanes són exemples editables. L'exportació reflecteix les files existents; genera una nova versió si afegeixes dates o blocs.
- No hi ha analítica ni comptador remot. Els fitxers es generen al navegador. No s'envien dades del club ni de la planificació. Cal implementar i verificar els comptadors agregats i la política de privacitat abans de publicar-los.
- Les orientacions no són un programa prescriptiu de càrregues o un instrument validat. Referències i guia dins de la web.

## Revisió v0.2
Vegeu [document de revisió funcional](REVISIO-v0.2.md). Inclou horari inici/final, diagrama de cicles, tres modes de registre, explicacions vinculades a la graella i calendari, exemple independent i guia didàctica bilingüe.

# Volta Games — site du studio

Site vitrine du studio : catalogue des jeux (The Last Bastion, Erynd Var, The Last Rewind)
et Valemont Chronicles en construction (action-RPG à la troisième personne, Unreal Engine 5).

Statique (HTML + CSS + JS natif), sans build ni dépendance : le dossier se publie tel quel
(Netlify, GitHub Pages, Render en site statique avec *Root Directory* `studio-site`).

```bash
cd studio-site && python3 -m http.server 8000   # http://localhost:8000
```

| Quoi | Où |
|---|---|
| Jeux, liens, statuts, galeries | `GAMES` en tête de `js/site.js` |
| Projets en construction (jalons, avancement) | `PROJECTS` dans `js/site.js` |
| Couleurs, typo, mise en page | `css/site.css` (variables `:root`) |
| Images | `assets/games/<jeu>/` (reprises des sites et dépôts de chaque jeu) |

La citadelle de Valemont est dessinée en direct en fil de fer dans un `<canvas>` en attendant
l'art final. Les images des jeux sont les originaux, copiés sans recompression. `prefers-reduced-motion` coupe les animations.

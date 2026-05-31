# Bonne Fête, Évelyne — Le Magazine 💐

Un magazine-hommage interactif pour la fête des mères, à feuilleter comme un vrai livre.
Couverture, puis le rythme **photo → strophe → photo → strophe** sur les 13 strophes du poème.

## Structure du projet

```
site/
│
├── index.html          ← Page principale (ne pas modifier)
│
├── css/
│   └── style.css       ← Styles (couleurs ivoire / lie-de-vin / or, typographie)
│
├── js/
│   ├── data.js         ← ✅ TON FICHIER — poème, titres, photos
│   └── flipbook.js     ← Moteur du flipbook (ne pas modifier)
│
└── assets/
    ├── cover.png       → Couverture (Mother Day)
    ├── m01.jpg … m13.jpg → Les 13 photos (une par strophe)
```

---

## Voir le magazine

Aucune installation : **double-clique simplement sur `index.html`** (il s'ouvre dans ton navigateur).
Tu peux aussi lancer un petit serveur local :

```bash
python3 -m http.server 8080
# puis ouvre http://localhost:8080
```

---

## Mettre en ligne (gratuit)

### Netlify (le plus simple)
1. Va sur netlify.com → compte gratuit
2. Glisse-dépose **tout le dossier `site/`** sur le dashboard
3. Tu reçois un lien direct ✅

### GitHub Pages
1. Crée un repo, upload les fichiers
2. Settings → Pages → Branch: main
3. Lien en 1 minute ✅

---

## Modifier le contenu

**Ouvre uniquement `js/data.js`.** Chaque page = un objet `{ l: …, r: … }`
(`l` = gauche, `r` = droite).

```js
{
  l: { t: 'img', src: 'assets/m01.jpg', num: 'I' },   // photo de gauche
  r: {
    t: 'text',
    num: 'Strophe I',
    title: 'Un nom comme une lumière',
    body: [
      "Premier vers,",
      "Deuxième vers,",
      "..."
    ]
  }
}
```

### Remplacer une photo
Change le `src` (ex. `src: 'assets/m05.jpg'`). Garde le même nom de fichier
pour ne rien casser, ou ajoute ta photo dans `assets/` et pointe dessus.

### Fils ou fille ?
Le poème est écrit **« d'un fils »** (strophe VIII). Pour **« d'une fille »**,
ouvre `data.js`, va à la strophe VIII et suis la note en commentaire.

### Types disponibles
| côté | `t`     | champs |
|------|---------|--------|
| gauche | `cover` | `src` |
| gauche | `img`   | `src`, `num` (chiffre romain) |
| droite | `intro` | `kicker`, `title`, `sub`, `body[]`, `sig` |
| droite | `text`  | `num`, `title`, `body[]`, `finale?` |

---

## Navigation

| Action | Résultat |
|--------|----------|
| → / ↓ / clic à droite | Page suivante |
| ← / ↑ / clic à gauche | Page précédente |
| Glisser (mobile) | Tourner la page |
| Clic sur une miniature | Saut direct |
| ⛶ | Plein écran |
| Début / Fin (Home / End) | Couverture / Finale |

Sur ordinateur : double-page avec tournage réaliste.
Sur téléphone : une page à la fois (passage automatique).

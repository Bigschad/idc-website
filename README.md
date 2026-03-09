# Investment Expert - Professional Website Template

Template professionnel complet pour site web d'investissement en private equity, basé sur le thème [Investment Expert](https://themeperch.com/themes/investment/elementor/home-video/).

## 🎨 Sections Complètes

### 1. Header
- ✅ **Barre utilitaire** : Horaires, téléphone, bouton "Work With Us"
- ✅ **Navigation fixe** : Logo, menu complet, icônes sociales et panier
- ✅ **Effet scroll** : Ombre au défilement

### 2. Hero Section
- ✅ **Vidéo YouTube en arrière-plan** : Plein écran avec overlay
- ✅ **Titre principal** : "Investment Expert is one of the largest..."
- ✅ **Bouton CTA** : "Find out more" avec effet hover

### 3. Features Section (6 boîtes)
- ✅ **Buy & Build Strategies**
- ✅ **Focus Lower Middle-Market**
- ✅ **Value Added Orientation**
- ✅ **Focus Market Segmentation**
- ✅ **Operator-First Philosophy** (boîte verte highlight avec bouton)
- ✅ **Culture of Integrity**

### 4. About Section
- ✅ **2 colonnes de texte** : "Founded in 1980..."
- ✅ **Boîte statistiques verte** : EWT, 12 offices, $2.4B investi

### 5. Sector Knowledge Section
- ✅ **Filtres interactifs** : All, Energy, Financials, Industrial, Technology, Materials
- ✅ **Cartes secteurs** : 5 secteurs avec icônes et descriptions
- ✅ **Animation** : Fade in/out au filtrage

### 6. Portfolio/Case Studies Section
- ✅ **Grille 3 colonnes** : 6+ projets avec gradients colorés
- ✅ **Effet hover** : Zoom sur image
- ✅ **Catégories** : Financials, Industrial, Technology, Energy, Materials

### 7. Team Section
- ✅ **6 membres** : Photos, noms, rôles
- ✅ **Grille responsive** : Jully Michael, Ronald Pablo, Jhon Michael, Christopher, Mary Porter, Robin Reynolds
- ✅ **Lien "Know more"** sur chaque membre

### 8. Testimonials Section
- ✅ **Citation principale** : "$2.4 billion in 150 transactions..."
- ✅ **Logos clients** : 6 clients en grille
- ✅ **2 témoignages** : Avec photos et citations

### 9. News/Blog Section
- ✅ **3 articles** avec images gradient
- ✅ **Dates et titres** : Design moderne
- ✅ **Lien "View all news"**

### 10. CTA Section
- ✅ **Fond bleu foncé** : "Make A Difference With Expert Team"
- ✅ **Bouton principal** : "Let's Work Together"

### 11. Footer Complet
- ✅ **4 colonnes** :
  - Description de l'entreprise
  - Liens utiles (About, Services, etc.)
  - Coordonnées (Adresse, téléphone, email)
  - Newsletter avec formulaire
- ✅ **Footer bottom** : Copyright et liens légaux

## 📁 Structure du Projet

```
idc-website/
├── index.html          # Page complète avec toutes les sections
├── styles.css          # Styles CSS complets (~1300 lignes)
├── script.js           # JavaScript avec filtres et animations
├── README.md           # Cette documentation
├── .gitignore          # Fichiers à ignorer
└── assets/
    ├── fonts/
    │   └── icons.css
    └── video/
        └── consultants-working.mp4
```

## 🎬 Vidéo Intégrée

La vidéo YouTube est déjà intégrée : [https://youtu.be/lMJXxhRFO1k](https://youtu.be/lMJXxhRFO1k)

- Lecture automatique
- Mode muet
- Lecture en boucle
- Plein écran responsive

## 🎨 Palette de Couleurs

```css
Vert principal : #7cb342 (boutons, highlights)
Bleu foncé : #2c3e50 (navigation, sections sombres)
Bleu très foncé : #1a252f (footer, features)
Beige/Doré : #c9a97a (barre utilitaire)
Gris clair : #f8f9fa (fond sections alternées)
Blanc : #ffffff
```

## ✨ Fonctionnalités JavaScript

### Animations
- ✅ Scroll fluide entre sections
- ✅ Fade-in des éléments au scroll
- ✅ Effet parallaxe sur les images
- ✅ Hover effects sur tous les éléments interactifs

### Filtres
- ✅ **Secteurs** : Filtrage dynamique par catégorie
- ✅ Transition smooth entre filtres
- ✅ Animation fade in/out

### Navigation
- ✅ Soulignement actif de la page en cours
- ✅ Menu sticky avec effet d'ombre au scroll
- ✅ Liens sociaux animés

### Formulaires
- ✅ **Newsletter** : Validation et soumission
- ✅ Messages de confirmation

## 📱 Design Responsive

### Desktop (1200px+)
- Grilles complètes : 3-6 colonnes selon les sections
- Tous les effets visuels activés

### Tablette (768px - 1024px)
- Grilles adaptées : 2-3 colonnes
- Navigation repliée
- Footer en 2 colonnes

### Mobile (< 768px)
- Tout en 1 colonne
- Navigation verticale
- Boutons et textes agrandis
- Footer empilé

## 🔧 Personnalisation

### Modifier les Couleurs
Dans `styles.css`, ligne 8-14 :
```css
:root {
    --primary-green: #7cb342;
    --dark-blue: #2c3e50;
    --beige: #c9a97a;
}
```

### Ajouter des Images Réelles
Remplacez les gradients dans `index.html` :
```html
<!-- Remplacez -->
style="background: linear-gradient(...);"

<!-- Par -->
style="background-image: url('assets/images/team1.jpg');"
```

### Modifier le Contenu
- **Textes** : directement dans `index.html`
- **Équipe** : section `.team-member`
- **Portfolio** : section `.portfolio-item`
- **Secteurs** : section `.sector-card`

## 🚀 Installation

1. **Clonez ou téléchargez** le projet
2. **Ouvrez** `index.html` dans votre navigateur
3. **Personnalisez** le contenu selon vos besoins

### Pour la production :
- Ajoutez vos images réelles dans `assets/images/`
- Remplacez les gradients par vos photos
- Mettez à jour tous les textes
- Configurez le formulaire newsletter avec votre backend

## 🌐 Compatibilité

- ✅ Chrome/Edge (toutes versions récentes)
- ✅ Firefox (toutes versions récentes)
- ✅ Safari (toutes versions récentes)
- ✅ Opera (toutes versions récentes)
- ✅ Mobile Safari & Chrome

## 📝 Technologies

- **HTML5** : Structure sémantique
- **CSS3** : Grid, Flexbox, Animations, Custom Properties
- **JavaScript Vanilla** : Pas de dépendances
- **Font Awesome 6.4.0** : Icônes
- **YouTube API** : Vidéo embed

## 🎯 Fonctionnalités Avancées

### Effets Visuels
- Transitions cubic-bezier pour mouvement naturel
- Transform GPU-accelerated pour performance
- Lazy loading des images
- Intersection Observer pour animations

### Optimisation
- Code CSS organisé par sections
- JavaScript modulaire
- Images optimisées (utilisez WebP en production)
- Chargement asynchrone des ressources

## 📄 Licence

Template libre d'utilisation pour projets personnels et commerciaux.

## 🆘 Support

Pour personnalisation ou questions :
- Consultez les commentaires dans le code
- Documentation Font Awesome : [fontawesome.com](https://fontawesome.com)
- Référence site original : [Investment Expert Theme](https://themeperch.com/themes/investment/elementor/home-video/)

---

**Note** : Ce template est une reproduction fidèle du thème Investment Expert. Pour ajouter vos propres images et contenus, remplacez les éléments de placeholder (gradients, textes génériques) par vos données réelles.
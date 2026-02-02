# Section THE PILLARS - Design Exact Reproduit

## ✅ Design Reproduit à l'Identique

### 🎨 Caractéristiques Visuelles

#### 1. **Cards (Cartes)**
- **Fond** : `#0a0c10` (noir profond)
- **Bordure** : `border-gray-800/50` (gris très sombre, semi-transparent)
- **Padding** : `p-8` (32px de tous les côtés)
- **Coins** : Carrés (pas de border-radius)
- **Hover** : Élévation de -8px + ombre portée

#### 2. **Coins Décoratifs**
- 4 coins avec lignes en L
- Taille : 8px × 8px
- Couleur : `border-gray-700/50`
- Position : Absolue aux 4 coins

#### 3. **Numéro (01, 02, 03)**
- **Taille** : `text-7xl` (72px)
- **Style** : Outline uniquement (transparent fill)
- **Stroke** : `1.5px rgba(255,255,255,0.15)`
- **Font** : Display (Playfair)
- **Weight** : 300 (Light)
- **Hover** : Stroke devient plus visible (0.25 opacity)

#### 4. **Icône**
- **Container** : Cercle de 48px (w-12 h-12)
- **Bordure** : `border-gray-700/50`
- **Icône** : 20px (w-5 h-5)
- **Couleur** : `text-gray-600`
- **Hover** : Rotation 360° + couleur plus claire
- **Position** : Top right de la card

#### 5. **Titre**
- **Taille** : `text-xl` (20px)
- **Couleur** : `text-white`
- **Weight** : Normal (400)
- **Tracking** : Tight (serré)
- **Margin** : mb-4 (16px en bas)

#### 6. **Description**
- **Taille** : `text-sm` (14px)
- **Couleur** : `text-gray-500`
- **Line Height** : Relaxed (1.625)
- **Weight** : Light (300)
- **Margin** : mb-8 (32px en bas)

#### 7. **Bouton "EXPLORE MODULES"**
- **Largeur** : 100% (w-full)
- **Padding** : `py-3` (12px vertical)
- **Bordure** : `border-gray-800` (1px)
- **Texte** : 
  - Taille : 10px
  - Tracking : 0.2em (très espacé)
  - Couleur : `text-gray-500`
  - Uppercase
- **Icône** : ArrowRight (12px)
- **Hover** : 
  - Bordure : `border-gray-600`
  - Texte : `text-gray-300`
  - Flèche : translate-x-1
  - Scale : 1.02

### 📐 Layout

#### Grid
```tsx
grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8
```
- **Mobile** : 1 colonne
- **Desktop** : 3 colonnes égales
- **Gap** : 24px (md) / 32px (lg)

#### Section
- **Padding** : `py-24 px-6 lg:px-16`
- **Max Width** : 7xl (1280px)
- **Background** : Grille subtile (opacity 5%)

### 🎭 Animations Framer Motion

#### Card Animation
```tsx
initial={{ opacity: 0, y: 40 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8, delay: index * 0.2 }}
```
- **Entrée** : Fade-in + slide up
- **Délai** : Stagger de 0.2s entre cards
- **Easing** : Cubic bezier personnalisé

#### Hover Effects
1. **Card** : `y: -8` + shadow
2. **Number** : Stroke plus visible
3. **Icon** : Rotation 360°
4. **Button** : Scale 1.02
5. **Arrow** : Translate-x-1

### 🎨 Icônes Utilisées

1. **Technical Reinforcement** : `Cpu` (processeur)
2. **Market Readiness** : `Target` (cible)
3. **Network Access** : `Network` (réseau)

### 📱 Responsive

#### Mobile (< 768px)
- 1 colonne
- Padding réduit
- Taille de texte adaptée

#### Desktop (≥ 768px)
- 3 colonnes
- Padding complet
- Hover effects actifs

## 🖼️ Image Hero

### Image Ajoutée
**WhatsApp Image 2026-01-30 at 16.00.30.jpeg**
- Laboratoire d'innovation
- Opacity : 50%
- Object-fit : cover
- Gradient overlay : from-[#05070a] via-[#05070a]/90

## ✨ Effets Spéciaux

### 1. **Corner Lines**
- Lignes décoratives aux 4 coins
- Apparaissent au hover
- Transition fluide

### 2. **Hover Glow**
- Gradient subtil du bas
- Opacity 0 → 100%
- Transition 500ms

### 3. **Background Grid**
- Grille subtile en arrière-plan
- Opacity 5%
- Taille : 80px × 80px

## 🎯 Résultat

La section THE PILLARS est maintenant **identique au design** :
- ✅ Proportions exactes
- ✅ Typographie respectée
- ✅ Icônes appropriées
- ✅ Animations fluides
- ✅ Hover effects élégants
- ✅ Coins décoratifs
- ✅ Numéros en outline
- ✅ Bouton full-width
- ✅ Image hero réelle

## 🚀 Accès

Voir le résultat sur : **http://localhost:5175/journees-incubation**

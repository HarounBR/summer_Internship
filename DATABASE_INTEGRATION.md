# Guide d'Intégration Base de Données - Articles

## 📍 État Actuel
Actuellement, vos articles sont stockés dans **localStorage** du navigateur :
- **Emplacement** : Navigateur local uniquement
- **Persistance** : Tant que les données du navigateur ne sont pas effacées
- **Limitation** : Visible uniquement sur le même ordinateur/navigateur

## 🔍 Où Trouver Vos Articles Actuels

### 1. Page d'Administration
- **URL** : `admin-view-articles.html`
- **Fonctionnalités** :
  - Visualiser tous les articles
  - Rechercher et filtrer
  - Voir les détails complets
  - Supprimer des articles
  - Exporter en JSON

### 2. Inspection Navigateur
```javascript
// Ouvrez la console F12 et tapez :
console.log(JSON.parse(localStorage.getItem('articles')));
```

### 3. Export JSON
- Utilisez le bouton "Exporter JSON" dans la page d'administration
- Sauvegarde complète de tous vos articles

## 🗄️ Options de Base de Données

### Option 1: Base de Données Simple (JSON Server)
**Avantages** : Facile à mettre en place, parfait pour débuter
```bash
# Installation
npm install -g json-server

# Créer db.json
{
  "articles": []
}

# Lancer le serveur
json-server --watch db.json --port 3001
```

**Code d'intégration** :
```javascript
// Remplacer dans admin-add-article.html
async function publishArticle() {
    const articleData = {
        // ... vos données existantes
    };
    
    try {
        const response = await fetch('http://localhost:3001/articles', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(articleData)
        });
        
        if (response.ok) {
            showToast('Article publié avec succès !', 'success');
        }
    } catch (error) {
        showToast('Erreur lors de la publication', 'error');
    }
}
```

### Option 2: Firebase (Google)
**Avantages** : Cloud, temps réel, facile à utiliser
```javascript
// Configuration Firebase
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc } from 'firebase/firestore';

const firebaseConfig = {
    // Votre configuration
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Publier un article
async function publishArticle() {
    try {
        const docRef = await addDoc(collection(db, "articles"), articleData);
        showToast('Article publié avec succès !', 'success');
    } catch (error) {
        showToast('Erreur lors de la publication', 'error');
    }
}
```

### Option 3: Supabase (Alternative à Firebase)
**Avantages** : Open source, PostgreSQL, interface SQL
```javascript
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'YOUR_SUPABASE_URL'
const supabaseKey = 'YOUR_SUPABASE_ANON_KEY'
const supabase = createClient(supabaseUrl, supabaseKey)

async function publishArticle() {
    const { data, error } = await supabase
        .from('articles')
        .insert([articleData])
    
    if (error) {
        showToast('Erreur lors de la publication', 'error');
    } else {
        showToast('Article publié avec succès !', 'success');
    }
}
```

### Option 4: Backend PHP/MySQL
**Avantages** : Contrôle total, hébergement classique
```php
<?php
// api/articles.php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, DELETE');
header('Access-Control-Allow-Headers: Content-Type');

$method = $_SERVER['REQUEST_METHOD'];

switch($method) {
    case 'POST':
        $data = json_decode(file_get_contents('php://input'), true);
        // Insérer en base MySQL
        break;
    case 'GET':
        // Récupérer les articles
        break;
    case 'DELETE':
        // Supprimer un article
        break;
}
?>
```

## 🚀 Migration Recommandée

### Étape 1: Exporter vos données actuelles
1. Aller sur `admin-view-articles.html`
2. Cliquer "Exporter JSON"
3. Sauvegarder le fichier

### Étape 2: Choisir votre solution
- **Débutant** : JSON Server
- **Cloud simple** : Firebase
- **Contrôle avancé** : Supabase
- **Hébergement classique** : PHP/MySQL

### Étape 3: Modifier le code
Je peux vous aider à modifier `admin-add-article.html` pour utiliser votre base de données choisie.

## 📊 Comparaison des Solutions

| Solution | Difficulté | Coût | Performance | Fonctionnalités |
|----------|------------|------|-------------|-----------------|
| localStorage | ⭐ | Gratuit | Locale | Basique |
| JSON Server | ⭐⭐ | Gratuit | Bonne | Développement |
| Firebase | ⭐⭐ | Freemium | Excellente | Temps réel |
| Supabase | ⭐⭐⭐ | Freemium | Excellente | SQL complet |
| PHP/MySQL | ⭐⭐⭐⭐ | Variable | Bonne | Contrôle total |

## 💡 Recommandation
Pour commencer rapidement : **Firebase** ou **Supabase**
- Pas de serveur à gérer
- Interface web pour visualiser les données
- APIs prêtes à l'emploi
- Possibilité d'évolution

Quelle solution préférez-vous que je vous aide à implémenter ?

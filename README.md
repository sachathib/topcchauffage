# Site de Vente de Bois de Chauffage

Site web complet pour la vente de bois de chauffage en ligne avec système de panier et envoi automatique d'emails avec les détails de paiement.

## 🚀 Fonctionnalités

- **Catalogue de produits** : 6 catégories différentes de bois (Chêne, Hêtre, Frêne, Bouleau, Charme, Mélange Premium)
- **Panier dynamique** : Ajout de produits par quantité (m³), pas par stère
- **Formulaire de commande complet** : Collecte de toutes les informations nécessaires
- **Envoi automatique d'email** : Envoi du RIB et de la référence de commande par email
- **Design moderne et responsive** : Interface utilisateur agréable sur tous les appareils

## 📦 Installation

1. Installez les dépendances :
```bash
npm install
```

2. Configurez vos identifiants email dans un fichier `.env` ou directement dans `server.js` :
   - Pour Gmail, vous devez créer un "Mot de passe d'application" dans votre compte Google
   - Variables d'environnement :
     ```
     EMAIL_USER=votre-email@gmail.com
     EMAIL_PASS=votre-mot-de-passe-application
     PORT=3000
     ```

3. Modifiez les informations bancaires dans `server.js` (ligne 17-22) :
   - Remplacer l'IBAN
   - Remplacer le BIC
   - Remplacer le nom du titulaire du compte

## 🏃 Démarrage

```bash
npm start
```

Pour le mode développement avec rechargement automatique :
```bash
npm run dev
```

Le site sera accessible sur `http://localhost:3000`

## 📧 Configuration Email

### Pour Gmail :
1. Activez la validation en 2 étapes sur votre compte Google
2. Allez dans "Sécurité" > "Mots de passe des applications"
3. Générez un nouveau mot de passe d'application
4. Utilisez ce mot de passe dans `EMAIL_PASS`

### Pour Outlook/Hotmail :
```javascript
const transporter = nodemailer.createTransport({
    service: 'hotmail',
    auth: {
        user: 'votre-email@outlook.com',
        pass: 'votre-mot-de-passe'
    }
});
```

## 🛠️ Personnalisation

### Modifier les produits
Éditez le tableau `products` dans `script.js`

### Modifier les prix
Les prix sont définis dans le tableau `products` en euros par m³

### Modifier les informations bancaires
Éditez l'objet `BANK_DETAILS` dans `server.js`

## 📝 Notes

- Les commandes sont stockées temporairement dans le panier (localStorage)
- Un email est envoyé automatiquement après chaque commande avec :
  - La référence de commande unique
  - Les détails de la commande
  - Les informations bancaires (RIB)
  - Les instructions de paiement

## 🔒 Sécurité

- Ne commitez jamais vos identifiants email ou informations bancaires
- Utilisez des variables d'environnement pour les données sensibles
- En production, utilisez HTTPS pour sécuriser les communications

## 📄 License

MIT


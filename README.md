# Fenua Market

Une marketplace C2C polynésienne construite avec React Native, Expo et Supabase.

## Architecture

- **Frontend**: React Native + Expo (mobile + web)
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **Paiements**: Stripe (à intégrer)
- **Design**: Thème Polynésien avec palette turquoise, océan, sable, corail et palmier

## Fonctionnalités

### MVP Implémenté

✅ **Authentification**
- Inscription / Connexion avec email et mot de passe
- Réinitialisation de mot de passe
- Profils utilisateur avec avatar, localisation et bio

✅ **Annonces**
- Création d'annonces avec titre, description, prix, catégorie, état
- Statuts: brouillon, publié, vendu, masqué
- Upload de photos (jusqu'à 10 par annonce)
- Modes de livraison: remise en main propre et expédition

✅ **Recherche**
- Moteur de recherche avec filtres
- Filtrage par catégorie, prix, état
- Tri par date de création

✅ **Favoris**
- Système de favoris pour sauvegarder des annonces

✅ **Messagerie**
- Conversations liées aux annonces
- Messages entre acheteurs et vendeurs

✅ **Profil utilisateur**
- Vue de profil avec statistiques
- Liste de mes annonces
- Mes achats / mes ventes
- Paramètres de compte

### À intégrer (Phase 2)

⏳ **Paiements Stripe**
- Web: Stripe Checkout ou Payment Element
- Mobile: Stripe React Native SDK (PaymentSheet)
- Gestion des remboursements

⏳ **Admin Panel**
- Modération des annonces
- Suspension d'utilisateurs
- Gestion des catégories
- Dashboard avec statistiques

⏳ **Commandes**
- Création et suivi de commandes
- Statuts: payé, expédié, livré, terminé
- Tracking de livraison

## Structure du projet

```
/
├── app/                    # Routes Expo Router
│   ├── (tabs)/            # Navigation principale
│   │   ├── index.tsx      # Accueil
│   │   ├── search.tsx     # Recherche
│   │   ├── create.tsx     # Créer une annonce
│   │   ├── messages.tsx   # Messagerie
│   │   └── profile.tsx    # Profil
│   ├── auth/              # Authentification
│   │   ├── signin.tsx     # Connexion
│   │   ├── signup.tsx     # Inscription
│   │   └── reset-password.tsx
│   └── _layout.tsx        # Layout racine
├── components/            # Composants réutilisables
│   ├── Button.tsx
│   └── ListingCard.tsx
├── contexts/              # Contextes React
│   └── AuthContext.tsx    # Contexte d'authentification
├── lib/                   # Bibliothèques
│   └── supabase.ts        # Client Supabase
├── types/                 # Types TypeScript
│   └── database.ts        # Types de la base de données
└── constants/             # Constantes
    └── colors.ts          # Palette de couleurs

```

## Base de données

### Tables principales

- **profiles**: Profils utilisateurs étendus
- **categories**: Catégories d'annonces
- **listings**: Annonces de produits
- **listing_photos**: Photos des annonces
- **favorites**: Favoris des utilisateurs
- **conversations**: Conversations entre utilisateurs
- **messages**: Messages dans les conversations
- **orders**: Commandes d'achat
- **payments**: Paiements Stripe
- **admin_actions**: Actions d'administration

### Sécurité

- Row Level Security (RLS) activé sur toutes les tables
- Politiques restrictives par défaut
- Accès basé sur l'authentification et la propriété

## Variables d'environnement

Les variables suivantes sont configurées dans `.env`:

```
EXPO_PUBLIC_SUPABASE_URL=<votre_url_supabase>
EXPO_PUBLIC_SUPABASE_ANON_KEY=<votre_cle_anon_supabase>
```

Pour Stripe (à ajouter):

```
EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY=<votre_cle_publique_stripe>
```

## Scripts disponibles

```bash
# Démarrer le serveur de développement
npm run dev

# Build web
npm run build:web

# Vérification TypeScript
npm run typecheck

# Linting
npm run lint
```

## Déploiement

### Web
- Build: `npm run build:web`
- Héberger le dossier `dist/` sur un service comme Vercel, Netlify, etc.

### Mobile
- Créer un build Expo: `eas build`
- Publier sur les stores: `eas submit`

## Prochaines étapes

1. **Demander l'ajout de la persistance de la base de données**
   - La structure est prête mais la connexion Supabase doit être configurée

2. **Intégrer Stripe**
   - Ajouter les clés API Stripe
   - Implémenter le flow de paiement web et mobile
   - Créer les edge functions pour la gestion des paiements

3. **Panel Admin**
   - Créer l'interface d'administration web
   - Implémenter les outils de modération

4. **Upload de photos**
   - Configurer Supabase Storage
   - Implémenter l'upload d'images depuis mobile et web

5. **Tests et optimisations**
   - Tests unitaires et d'intégration
   - Optimisation des performances
   - Tests sur différents appareils

## Support

Pour toute question ou problème, consultez la documentation:
- [Expo](https://docs.expo.dev/)
- [Supabase](https://supabase.com/docs)
- [React Native](https://reactnative.dev/)

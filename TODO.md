# TODO — Elikia Market

Backlog établi à partir de l’état actuel de l’application. Les priorités indiquent l’ordre recommandé avant une mise en production.

## P0 — Indispensable avant toute vente réelle

- [ ] Choisir et créer le backend (API et base de données), avec des environnements de développement, de test et de production.
- [ ] Définir les données persistantes : clients, produits, catégories, stocks, adresses, paniers, commandes, paiements et livraisons.
- [ ] Implémenter l’inscription, la connexion, la déconnexion, la récupération de compte et la gestion sécurisée des sessions.
- [ ] Remplacer les produits et catégories statiques de `src/data/` par les données du backend; gérer prix, disponibilité et stock côté serveur.
- [ ] Persister le panier et synchroniser son contenu avec le compte client. Le panier actuel est une liste de démonstration conservée uniquement en mémoire.
- [ ] Réaliser le parcours de commande côté serveur : validation du panier, adresse, frais de livraison, calcul des totaux et création idempotente de la commande.
- [ ] Intégrer un prestataire de paiement adapté au marché visé. Vérifier les paiements côté serveur et par webhook; ne jamais stocker les données de carte bancaire.
- [ ] Définir les zones, tarifs et statuts de livraison, puis permettre au client de suivre sa commande.
- [ ] Sécuriser l’API : validation des entrées, autorisations, secrets en variables d’environnement, limitation des requêtes, journalisation et sauvegardes.

## P1 — Parcours essentiels de l’application

- [ ] Connecter les boutons « Ajouter » de l’accueil et du catalogue au panier partagé; afficher une confirmation et le nombre d’articles.
- [ ] Rendre la recherche de l’accueil fonctionnelle et permettre de filtrer le catalogue par nom, catégorie et disponibilité.
- [ ] Relier les cartes de catégories et les actions « Voir tout » aux filtres ou écrans correspondants.
- [ ] Harmoniser les catégories : le filtre du catalogue n’inclut pas « Poudres » et le libellé « Thés & infusions » diffère de la catégorie produit « Thés ».
- [ ] Implémenter les favoris et les synchroniser avec le compte client.
- [ ] Relier la suppression d’article, les quantités, le compteur du panier et le résumé à une source de données persistante.
- [ ] Implémenter le bouton « Continuer la commande » avec validation des articles et gestion des erreurs.
- [ ] Relier les boutons de connexion et de création de compte au parcours d’authentification.
- [ ] Implémenter les rubriques du profil : commandes, adresses, favoris, aide et paramètres.
- [ ] Donner une action au bouton de notifications et gérer les permissions ainsi que les préférences utilisateur.
- [ ] Ajouter un espace d’administration sécurisé pour gérer le catalogue, les stocks, les prix et les commandes.

## Pages manquantes à créer

Les routes actuelles couvrent l’accueil, les rayons, le panier et le profil. Les écrans ci-dessous ne sont pas encore des pages dédiées; certaines fonctionnalités apparaissent seulement comme des options non reliées dans le profil.

### P0 — Nécessaires pour acheter

- [ ] Connexion : formulaire, validation et retours d’erreur.
- [ ] Création de compte : formulaire et confirmation de l’inscription.
- [ ] Récupération ou réinitialisation du mot de passe.
- [ ] Adresse de livraison : choisir, ajouter et modifier une adresse pendant la commande.
- [ ] Livraison et paiement : choisir le mode de livraison et le moyen de paiement.
- [ ] Confirmation de commande : récapitulatif, numéro de commande et prochaine étape.

### P1 — Parcours client principaux

- [ ] Détail d’un produit : photos, description, prix, disponibilité, quantité et ajout au panier.
- [ ] Résultats de recherche : liste des produits, filtres et état sans résultat.
- [ ] Mes favoris : liste des produits enregistrés et actions associées.
- [ ] Mes commandes : historique avec statuts.
- [ ] Détail et suivi d’une commande : articles, adresse, paiement et étapes de livraison.
- [ ] Mes adresses : liste, ajout, modification et suppression des adresses enregistrées.
- [ ] Notifications : liste des notifications et état lu/non lu.
- [ ] Aide et support : coordonnées ou formulaire de contact et réponses aux questions fréquentes.
- [ ] Paramètres : préférences du compte, notifications et déconnexion.

### P2 — Pages complémentaires

- [ ] Programme de fidélité : solde, historique et règles des avantages.
- [ ] Informations légales : politique de confidentialité, conditions d’utilisation et conditions de vente.
- [ ] Pages d’indisponibilité réseau et d’erreur générale avec une action pour réessayer.
- [ ] Interface d’administration web séparée de l’application client pour gérer produits, stocks et commandes.

## P2 — Fiabilité, qualité et expérience utilisateur

- [ ] Ajouter des états de chargement, d’erreur, de liste vide et de perte de connexion pour les écrans alimentés par le backend.
- [ ] Remplacer les images de démonstration Unsplash par des médias contrôlés par l’application et prévoir un visuel de secours en cas d’échec réseau.
- [ ] Adapter toutes les surfaces et tous les textes au thème clair/sombre; plusieurs cartes du panier et du profil ont actuellement des fonds blancs ou beiges fixes.
- [ ] Ajouter des tests unitaires pour les prix, quantités, filtres et règles du panier.
- [ ] Ajouter des tests d’intégration pour l’authentification, les commandes, les paiements et les erreurs API.
- [ ] Ajouter des tests de parcours mobile couvrant navigation, recherche, panier et commande.
- [ ] Configurer et exécuter le lint dans le projet et automatiser les vérifications TypeScript et tests en intégration continue.
- [ ] Vérifier l’accessibilité : libellés des boutons, ordre de navigation, tailles des cibles tactiles, contraste et lecteurs d’écran.
- [ ] Remplacer les listes non virtualisées par `FlatList` si le catalogue ou l’historique de commandes devient volumineux.

## P3 — Améliorations ultérieures

- [ ] Ajouter les avis, notes et détails enrichis des produits.
- [ ] Ajouter les promotions, codes de réduction et programme de fidélité connecté au compte.
- [ ] Ajouter des préférences de notification et des notifications de suivi de commande.
- [ ] Ajouter la localisation et la sélection de langue/devise si plusieurs marchés sont ciblés.
- [ ] Mesurer les performances et la disponibilité de l’API et définir des alertes de production.

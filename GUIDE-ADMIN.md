# Gérer les machines du site — guide simple

Tout se fait depuis le téléphone, sur la page **/admin** du site
(exemple : `https://hassan-machines.vercel.app/admin`).

> 💡 Astuce : ouvrez la page puis **« Ajouter à l'écran d'accueil »** dans le menu du navigateur :
> elle s'ouvre ensuite comme une application.

---

## 🔑 Se connecter
1. Ouvrir **…/admin**
2. Taper le **mot de passe**, puis **Se connecter**.

La session reste ouverte jusqu'à la fermeture du navigateur. Bouton **Déconnexion** en haut.

## ➕ Ajouter une machine
1. **＋ Ajouter une machine**
2. **📷 Ajouter des photos** → prendre les photos ou les choisir dans la galerie (jusqu'à 12).
   - La photo avec l'étiquette **Principale** s'affiche sur la carte du catalogue.
   - Pour en choisir une autre : toucher **1re photo** sur la photo voulue.
   - Le **✕** retire une photo.
3. Remplir : **Nom**, **Catégorie**, **Prix** (vide = « Prix sur demande »), **Statut**.
4. Facultatif : **Description courte** et **Caractéristiques**, une par ligne, sous la forme `Nom: valeur`
   ```
   Vitesse: 5000 pts/min
   Moteur: Servo 550 W
   ```
5. Facultatif : **Version arabe**. Si elle est vide, le site affiche le texte français.
6. **Enregistrer** → la machine est en ligne tout de suite.

## ✏️ Modifier
Toucher **Modifier** (ou la photo) → changer ce qu'il faut → **Enregistrer**.

## ✅ Machine vendue
Toucher **Vendue** → elle disparaît du site, mais reste dans l'onglet **Vendues**.
Pour la remettre en vente : onglet **Vendues** → **Remettre en vente**.

## 🗑️ Supprimer
**Supprimer** → confirmer. La machine et ses photos sont effacées définitivement.
(Pour une machine vendue, préférez **Vendue** : on garde l'historique.)

## ⭐ Badges
| Statut | Sur le site |
|---|---|
| Disponible | Affichée normalement |
| Nouveau | Badge bleu « Nouveau » |
| Promo | Badge rouge « Promo » |
| Vendue | **Cachée** |

## ❓ Problèmes
| Problème | Solution |
|---|---|
| « Mot de passe incorrect » | Vérifier majuscules / espaces |
| Déconnecté tout seul | Se reconnecter (le navigateur a été fermé) |
| Une photo ne s'envoie pas | Réessayer avec une connexion Wi-Fi ou 4G stable |
| Les 4 machines d'exemple s'affichent | Normal tant que rien n'est enregistré : modifiez-les ou supprimez-les |

---

### Pour la personne qui gère l'hébergement (Vercel)
- Les machines et les photos sont stockées dans **Vercel Blob** (fichier `catalogue.json` + dossier `photos/`).
- Variables nécessaires sur Vercel : `BLOB_READ_WRITE_TOKEN` (ajoutée automatiquement en connectant le Blob store)
  et `ADMIN_PASSWORD` (le mot de passe de Hassan).
- Changer le mot de passe : Vercel → Projet → Settings → Environment Variables → `ADMIN_PASSWORD`, puis redéployer.
- En local (`npm run dev`), la page /admin fonctionne aussi : mot de passe lu dans `.env.local` (`ADMIN_PASSWORD="…"`), données dans `.local-data/`.

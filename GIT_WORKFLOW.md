# 🔧 Git Workflow - BioTwin

## 📁 Structure du Repository (Monorepo)

Votre projet utilise une **structure monorepo** avec:
```
BioTwin/
├── backend/          # Spring Boot backend
├── frontend/         # Angular frontend
├── .gitignore        # Fichiers ignorés
└── README.md         # Documentation principale
```

## ✅ Pourquoi Monorepo (pas de sous-modules)?

- ✅ **Simplicité**: Un seul repository à cloner
- ✅ **Cohérence**: Backend et frontend évoluent ensemble
- ✅ **Historique unique**: Facile de voir l'évolution complète
- ✅ **CI/CD simplifié**: Un seul pipeline
- ✅ **Pas de sync complexe**: Pas de problèmes de versions entre repos

## 🌿 Branches Recommandées

```bash
# Branche principale (production)
main

# Branche de développement
develop

# Branches de features
feature/nom-de-la-feature

# Branches de fix
fix/nom-du-bug
```

## 📝 Workflow Quotidien

### 1️⃣ Créer une nouvelle feature
```bash
git checkout develop
git pull origin develop
git checkout -b feature/nom-feature
# ... travail ...
git add .
git commit -m "feat: description de la feature"
git push origin feature/nom-feature
```

### 2️⃣ Messages de commit (Convention)
```bash
# Format: <type>: <description>

feat:     # Nouvelle fonctionnalité
fix:      # Correction de bug
refactor: # Refactoring sans changement de fonctionnalité
style:    # Changements de style/format
docs:     # Documentation
test:     # Ajout/modification de tests
chore:    # Tâches de maintenance

# Exemples:
git commit -m "feat: add heart rate pulsating rings visualization"
git commit -m "fix: correct WebSocket connection timeout"
git commit -m "refactor: improve avatar component performance"
```

### 3️⃣ Mettre à jour depuis develop
```bash
git checkout feature/ma-feature
git fetch origin
git rebase origin/develop
# Résoudre les conflits si nécessaire
git push origin feature/ma-feature --force-with-lease
```

## 🔄 Merge vers develop/main

```bash
# Après validation de la feature
git checkout develop
git merge --no-ff feature/nom-feature
git push origin develop

# Pour release en production
git checkout main
git merge --no-ff develop
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin main --tags
```

## 🚀 Commandes Utiles

### Voir l'état du repository
```bash
git status
git log --oneline --graph --all
```

### Annuler des changements
```bash
# Annuler avant commit
git restore <fichier>
git restore .

# Annuler le dernier commit (garder les changements)
git reset --soft HEAD~1

# Annuler le dernier commit (supprimer les changements)
git reset --hard HEAD~1
```

### Stash (mettre de côté temporairement)
```bash
git stash                    # Mettre de côté
git stash list               # Voir les stash
git stash apply             # Réappliquer
git stash pop               # Réappliquer et supprimer
```

## 📦 Configuration Remote (GitHub/GitLab)

```bash
# Ajouter un remote
git remote add origin https://github.com/votre-username/BioTwin.git

# Pousser pour la première fois
git push -u origin main

# Créer la branche develop
git checkout -b develop
git push -u origin develop
```

## 🔐 Fichiers Ignorés (.gitignore)

Le `.gitignore` est déjà configuré pour ignorer:
- `backend/target/` - Build Maven
- `frontend/node_modules/` - Dépendances npm
- `frontend/dist/` - Build Angular
- `.idea/`, `.vscode/` - Config IDE
- `.env*` - Variables d'environnement sensibles

## 📊 Stratégie de Tags

```bash
# Tag pour releases
git tag -a v1.0.0 -m "Release 1.0.0: Initial release"
git tag -a v1.1.0 -m "Release 1.1.0: Added pulse rings"

# Pousser les tags
git push origin --tags

# Lister les tags
git tag -l
```

## 🎯 Bonnes Pratiques

1. **Commit souvent**: Petits commits fréquents plutôt que gros commits rares
2. **Messages clairs**: Décrivez ce que vous avez fait et pourquoi
3. **Pull avant Push**: Toujours `git pull` avant `git push`
4. **Tests avant commit**: Vérifiez que tout compile et fonctionne
5. **Review de code**: Faites relire vos changements importants
6. **Branch par feature**: Une branche = une fonctionnalité/fix

## 🔧 Configuration Recommandée

```bash
# Votre identité
git config --global user.name "Votre Nom"
git config --global user.email "votre.email@example.com"

# Éditeur par défaut
git config --global core.editor "code --wait"

# Fin de ligne (Windows)
git config --global core.autocrlf true

# Couleurs
git config --global color.ui auto

# Alias utiles
git config --global alias.st status
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.cm commit
git config --global alias.lg "log --oneline --graph --all"
```

## 📚 Ressources

- [Git Documentation](https://git-scm.com/doc)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Git Flow](https://nvie.com/posts/a-successful-git-branching-model/)

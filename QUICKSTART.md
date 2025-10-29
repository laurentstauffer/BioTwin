# 🚀 Guide de Démarrage Rapide - BioTwin

## Démarrage en 3 étapes

### Étape 1 : Vérifier les prérequis

Assurez-vous d'avoir installé :
- ✅ **Java 17+** - [Télécharger](https://adoptium.net/)
- ✅ **Node.js 18+** - [Télécharger](https://nodejs.org/)
- ✅ **Maven 3.8+** - [Télécharger](https://maven.apache.org/download.cgi)

Vérifier les installations :
```bash
java -version
node --version
mvn --version
```

### Étape 2 : Démarrer le Backend

#### Windows
Double-cliquez sur `start-backend.bat` ou exécutez :
```bash
start-backend.bat
```

#### Linux/Mac
```bash
chmod +x start-backend.sh
./start-backend.sh
```

#### Manuellement
```bash
cd backend
mvn spring-boot:run
```

✅ Le backend démarre sur **http://localhost:8080**

### Étape 3 : Démarrer le Frontend

Dans un **nouveau terminal** :

#### Windows
Double-cliquez sur `start-frontend.bat` ou exécutez :
```bash
start-frontend.bat
```

#### Linux/Mac
```bash
chmod +x start-frontend.sh
./start-frontend.sh
```

#### Manuellement
```bash
cd frontend
npm install
npm start
```

✅ Le frontend démarre sur **http://localhost:4200**

## 🎉 C'est parti !

Ouvrez votre navigateur et allez sur **http://localhost:4200**

Vous devriez voir :
- 🤖 Un avatar 3D qui pulse au rythme des battements cardiaques
- 📊 Un HUD avec les métriques en temps réel (BPM, Stress, Sommeil)
- 🔄 Des données simulées qui s'actualisent toutes les 2 secondes
- ✅ Un indicateur de connexion vert en haut à gauche

## ❓ Problèmes Courants

### Le backend ne démarre pas
- Vérifiez que Java 17+ est installé : `java -version`
- Vérifiez que Maven est installé : `mvn --version`
- Assurez-vous que le port 8080 n'est pas déjà utilisé

### Le frontend ne démarre pas
- Vérifiez que Node.js est installé : `node --version`
- Supprimez `node_modules` et réinstallez : `rm -rf node_modules && npm install`
- Assurez-vous que le port 4200 n'est pas déjà utilisé

### L'avatar ne se connecte pas au backend
- Vérifiez que le backend est bien démarré sur http://localhost:8080
- Testez l'endpoint : http://localhost:8080/api/status
- Vérifiez la console du navigateur pour les erreurs WebSocket

### Erreurs TypeScript dans le frontend
- Ignorez-les pour le moment, elles disparaîtront après `npm install`
- Les modules Angular seront installés lors de la première exécution

## 🔧 Commandes Utiles

### Backend
```bash
# Démarrer
cd backend && mvn spring-boot:run

# Compiler
mvn clean package

# Tester
mvn test
```

### Frontend
```bash
# Démarrer
cd frontend && npm start

# Build production
npm run build

# Installer les dépendances
npm install
```

## 📱 Tester l'Application

1. **Connexion WebSocket** : Vérifiez l'indicateur vert "Connected" en haut à droite
2. **Avatar animé** : L'avatar doit pulser et changer de couleur
3. **Métriques en temps réel** : Les valeurs BPM, Stress et Sleep doivent s'actualiser
4. **Timestamp** : Le timestamp doit se mettre à jour toutes les 2 secondes

## 🎨 Personnalisation Rapide

### Changer la fréquence des données
Fichier : `backend/src/main/java/com/biotwin/service/DataSimulator.java`
```java
scheduler.scheduleAtFixedRate(..., 0, 2, TimeUnit.SECONDS);
//                                    ^ Changer cette valeur (en secondes)
```

### Changer les couleurs
Fichier : `frontend/src/styles.css`
```css
/* Modifier ces valeurs */
--primary-color: #00ffff;
--background-dark: #0a0e27;
```

## 📚 Documentation Complète

Pour plus d'informations, consultez le [README.md](./README.md)

## 🆘 Besoin d'Aide ?

- 📖 Lisez le README complet
- 🐛 Ouvrez une issue sur GitHub
- 💬 Consultez la documentation Angular et Spring Boot

---

**Bon développement ! 🚀**

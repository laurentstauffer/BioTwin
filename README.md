# BioTwin — My Digital Twin

Un jumeau numérique futuriste qui réagit en temps réel à des données biométriques (BPM, stress, sommeil).

![BioTwin Banner](https://img.shields.io/badge/BioTwin-Digital_Twin-00ffff?style=for-the-badge)
![Angular](https://img.shields.io/badge/Angular-17+-DD0031?style=flat&logo=angular)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.2-6DB33F?style=flat&logo=spring)
![Three.js](https://img.shields.io/badge/Three.js-3D-000000?style=flat&logo=three.js)

## 🚀 Features

- **Avatar 3D interactif** : Modèle low-poly qui pulse et réagit en temps réel
- **HUD futuriste** : Interface holographique avec métriques en temps réel
- **WebSocket en temps réel** : Communication bidirectionnelle entre frontend et backend
- **Mode simulation** : Génération automatique de données pour la démo
- **Responsive** : Adapté aux différentes tailles d'écran
- **Animations fluides** : Utilisation de GSAP et Three.js pour des transitions douces

## 📊 Visualisations

### Données biométriques affichées :
- **BPM (Battements par minute)** : 55-145 BPM avec pulse visuel
- **Niveau de stress** : 0-100% avec gradient de couleur
- **Qualité du sommeil** : 0-100 avec indicateurs visuels

### Effets visuels :
- Pulsation du corps synchronisée au BPM
- Glow et changement de couleur selon le stress (cyan → rouge)
- Inclinaison posturale selon la qualité du sommeil
- Anneaux et indicateurs SVG animés

## 🛠️ Stack Technique

### Frontend
- **Angular 17+** - Framework principal
- **Three.js** - Rendu 3D
- **GSAP** - Animations
- **RxJS** - Gestion des flux temps réel
- **WebSocket natif** - Communication temps réel

### Backend
- **Spring Boot 3.2** - Framework backend
- **WebSocket** - Communication temps réel
- **Java 17** - Langage backend
- **Maven** - Gestion des dépendances

## 📁 Structure du Projet

```
BioTwin/
├── backend/                          # Backend Spring Boot
│   ├── src/main/java/com/biotwin/
│   │   ├── BioTwinApplication.java   # Point d'entrée
│   │   ├── config/
│   │   │   └── WebSocketConfig.java  # Configuration WebSocket
│   │   ├── websocket/
│   │   │   └── DataWebSocketHandler.java  # Handler WebSocket
│   │   ├── service/
│   │   │   └── DataSimulator.java    # Simulateur de données
│   │   ├── model/
│   │   │   └── BiometricData.java    # Modèle de données
│   │   └── controller/
│   │       └── StatusController.java # Endpoints REST
│   └── pom.xml
│
├── frontend/                         # Frontend Angular
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/services/
│   │   │   │   └── ws.service.ts     # Service WebSocket
│   │   │   ├── features/avatar/
│   │   │   │   ├── avatar.component.ts     # Composant 3D
│   │   │   │   └── avatar-hud.component.ts # Composant HUD
│   │   │   └── app.component.ts      # Composant principal
│   │   ├── index.html
│   │   ├── main.ts
│   │   └── styles.css
│   ├── package.json
│   └── angular.json
│
└── README.md
```

## 🚦 Installation et Démarrage

### Prérequis

- **Java 17+** : [Download](https://adoptium.net/)
- **Node.js 18+** et npm : [Download](https://nodejs.org/)
- **Maven 3.8+** : [Download](https://maven.apache.org/download.cgi)

### Option 1 : Démarrage Rapide (Développement Local)

#### 1. Démarrer le Backend

```bash
cd backend
mvn spring-boot:run
```

Le backend démarre sur `http://localhost:8080`
WebSocket disponible sur `ws://localhost:8080/ws/live`

#### 2. Démarrer le Frontend (dans un nouveau terminal)

```bash
cd frontend
npm install
npm start
```

L'application Angular démarre sur `http://localhost:4200`

### Option 2 : Démarrage avec Scripts

#### Windows

```bash
# Backend
cd backend
start cmd /k "mvn spring-boot:run"

# Frontend
cd frontend
start cmd /k "npm install && npm start"
```

#### Linux/Mac

```bash
# Backend
cd backend
./mvnw spring-boot:run &

# Frontend
cd frontend
npm install && npm start
```

## 🌐 Accès à l'Application

Une fois les deux serveurs démarrés :

1. Ouvrir votre navigateur
2. Aller sur `http://localhost:4200`
3. L'avatar devrait se connecter automatiquement au backend
4. Les données biométriques simulées s'affichent en temps réel

## 📡 API Endpoints

### REST API

- **GET** `/api/status` - Statut du serveur et nombre de connexions actives
- **GET** `/api/health` - Health check

### WebSocket

- **WS** `/ws/live` - Flux de données biométriques en temps réel

Format des messages :
```json
{
  "bpm": 75,
  "stress": 0.3,
  "sleep": 85,
  "timestamp": "2025-01-29T10:30:00.000Z"
}
```

## 🎨 Personnalisation

### Modifier la fréquence d'envoi des données

Dans `backend/src/main/java/com/biotwin/service/DataSimulator.java` :
```java
scheduler.scheduleAtFixedRate(..., 0, 2, TimeUnit.SECONDS);
// Changer '2' pour la fréquence désirée en secondes
```

### Modifier les plages de valeurs

Dans `DataSimulator.java` :
```java
int bpm = 55 + random.nextInt(90);      // BPM: 55-144
double stress = random.nextDouble();     // Stress: 0-1
double sleep = 50 + random.nextInt(51); // Sleep: 50-100
```

### Changer les couleurs du thème

Dans `frontend/src/styles.css` :
```css
--primary-color: #00ffff;  /* Cyan */
--background-dark: #0a0e27;
--background-light: #1a1f3a;
```

## 🔧 Configuration

### CORS (Production)

Dans `WebSocketConfig.java`, remplacer :
```java
.setAllowedOrigins("*")
```
Par :
```java
.setAllowedOrigins("https://votre-domaine.com")
```

### Port du Backend

Dans `backend/src/main/resources/application.properties` :
```properties
server.port=8080  # Changer si nécessaire
```

### URL WebSocket Frontend

Dans `frontend/src/app/core/services/ws.service.ts` :
```typescript
connect(url: string = 'ws://localhost:8080/ws/live')
// Changer l'URL pour la production
```

## 📦 Build Production

### Backend (JAR)

```bash
cd backend
mvn clean package
java -jar target/biotwin-backend-1.0.0.jar
```

### Frontend (Distribution)

```bash
cd frontend
npm run build
# Les fichiers de distribution seront dans frontend/dist/
```

## 🐳 Docker (Optionnel)

### Backend Dockerfile

```dockerfile
FROM eclipse-temurin:17-jdk-alpine
WORKDIR /app
COPY target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

### Frontend Dockerfile

```dockerfile
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist/biotwin-frontend /usr/share/nginx/html
EXPOSE 80
```

## 🚀 Déploiement

### Backend
- **Railway** / **Render** / **Heroku**
- Upload le JAR ou connecter le repo GitHub

### Frontend
- **Vercel** / **Netlify**
- Connecter le repo, définir `frontend` comme répertoire de base
- Build command: `npm run build`
- Output directory: `dist/biotwin-frontend`

## 🔮 Évolutions Futures

- [ ] Intégration Garmin Connect API (OAuth2)
- [ ] Intégration Fitbit API
- [ ] Modèle 3D personnalisable (upload GLB)
- [ ] Historique des données (graphiques 24h)
- [ ] Alertes et notifications
- [ ] Mode multi-utilisateurs
- [ ] Export des données (CSV/JSON)
- [ ] Thèmes personnalisables
- [ ] Mode VR/AR

## 🤝 Contribuer

Les contributions sont les bienvenues ! Pour contribuer :

1. Fork le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📝 License

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👤 Auteur

Créé avec ❤️ pour démontrer l'intégration Angular + Three.js + Spring Boot

## 🙏 Remerciements

- **Three.js** pour le rendu 3D
- **GSAP** pour les animations
- **Spring Boot** pour le backend robuste
- **Angular** pour le framework frontend moderne

---

⭐ Si ce projet vous plaît, n'hésitez pas à lui donner une étoile !

Pour toute question ou suggestion : ouvrez une issue sur GitHub.

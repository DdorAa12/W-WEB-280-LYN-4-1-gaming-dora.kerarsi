FROM node:20-alpine

WORKDIR /app

# Copie les fichiers de dépendance depuis le sous-dossier app
COPY app/package*.json ./

# Installe les dépendances
RUN npm install

# Copie tout le reste du code source depuis app/
COPY app/. .

EXPOSE 8080

CMD ["npm", "run", "dev"]

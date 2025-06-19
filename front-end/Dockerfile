# Étape 1 : Build Angular
FROM node:16.16.0-alpine AS build-stage

RUN apk add --no-cache sed

ARG PORT
WORKDIR /usr/local/app

COPY .editorconfig angular.json default.conf package*.json tsconfig*.json ./
COPY ./src ./src

# Remplace le port dans l'environnement prod (si tu utilises une variable <PORT>)
RUN sed -i "s/<PORT>/${PORT:-8000}/g" ./src/environments/environment.prod.ts

RUN npm install
RUN npm run build

# Étape 2 : Serveur nginx sécurisé (non-root)
FROM nginxinc/nginx-unprivileged:latest

USER nginx

COPY --from=build-stage /usr/local/app/dist/starter-quiz-two /usr/share/nginx/html/
COPY --from=build-stage /usr/local/app/default.conf /etc/nginx/conf.d/

EXPOSE 4200

CMD ["nginx", "-g", "daemon off;"]

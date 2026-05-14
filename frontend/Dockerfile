
# Étape 1 : Build Vue
FROM node:22.12 AS build
WORKDIR /app
COPY package*.json ./
RUN rm -rf node_modules package-lock.json && npm cache clean --force && npm install
COPY . .

# # Étape 2 : Servir avec Nginx
# FROM nginx:alpine
# COPY --from=build /app/dist /usr/share/nginx/html
# COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 5173
CMD ["npm", "run", "dev"] 
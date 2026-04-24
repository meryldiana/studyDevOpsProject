FROM node:20 as build

WORKDIR /app
COPY . .
RUN npm install && npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
# ↓ додай свій конфіг для SPA
COPY nginx.conf /etc/nginx/conf.d/default.conf
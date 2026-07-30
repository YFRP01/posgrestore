FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY backend ./backend
COPY frontend/dist ./frontend/dist

EXPOSE 3000

CMD ["npm", "start"]
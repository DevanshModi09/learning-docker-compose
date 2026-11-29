FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npx prisma generate

RUN npm run build

ENV DATABASE_URL="postgresql://postgres:mysecretpassword@postgres-db:5432/postgres"

EXPOSE 3000

CMD ["npm", "start"]

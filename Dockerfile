FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
COPY prisma ./prisma/

RUN npm install
RUN npx prisma generate

COPY . .

RUN npm run build

EXPOSE 3000

ENV DATABASE_URL="postgresql://neondb_owner:npg_fvG31BimYszH@ep-sparkling-flower-ahj9yql4-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require"
ENV NODE_ENV=production

CMD ["npm", "start"]

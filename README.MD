## Manual installation

- Install Node.js locally
- Clone the repo
- Install dependencies (`npm install`)
- Start the DB locally
  - `docker run -e POSTGRES_PASSWORD=mysecretpassword -d -p 5432:5432 postgres`
- Change the `.env` file and update your DB credentials
- Run `npx prisma migrate dev`
- Run `npx prisma generate`
- Run `npm run build`
- Run `npm start`

## Docker installation

- Install Docker
- Create a Docker network
  - `docker network create my-network`
- Start PostgreSQL
  - `docker run -d --name postgres-db --network my-network -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=password -e POSTGRES_DB=postgres -p 5432:5432 postgres:17`
- Update the `.env` file
  - `DATABASE_URL="postgresql://postgres:password@postgres-db:5432/postgres"`
- Build the image
  - `docker build -t user-project .`
- Run Prisma migrations
  - `docker run --rm --network my-network --env-file .env user-project npx prisma migrate dev --name init`
- Start the image
  - `docker run -d --name backend --network my-network --env-file .env -p 3000:3000 user-project`

## Docker Compose installation steps

- Install Docker and Docker Compose
- Run `docker compose up`
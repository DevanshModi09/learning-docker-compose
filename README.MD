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

-Make sure you have docker installed 
-Run postgress in a docker container with a network 
-Now build the image 
-Now run that image on the same network you are running postgress with the env var . 

## Docker Compose installation steps

- Install Docker and Docker Compose
- Run `docker compose up`
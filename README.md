\# FindIt — Lost and Found Management System



FindIt is a full-stack web application designed to help people report, search, and recover lost and found items.



\## Features



\- Report lost and found items.

\- Browse all reported items.

\- Search by item name, description, or location.

\- Filter items by Lost or Found.

\- Delete item listings.

\- Responsive user interface.



\## Tech Stack



\*\*Frontend\*\*

\- React.js

\- Vite

\- JavaScript

\- CSS



\*\*Backend\*\*

\- Node.js

\- Express.js

\- Mongoose



\*\*Database\*\*

\- MongoDB



\*\*DevOps\*\*

\- Docker

\- Docker Compose

\- Nginx

\- Git and GitHub

\- AWS EC2 (planned)

\- GitHub Actions CI/CD (planned)



\## Project Structure



```text

FindIt/

├── client/

│   ├── src/

│   │   ├── components/

│   │   └── pages/

│   ├── Dockerfile

│   └── nginx.conf

├── server/

│   ├── models/

│   ├── routes/

│   ├── Dockerfile

│   └── server.js

├── docker-compose.yml

├── .gitignore

└── README.md

```



\## Run Using Docker



\### Prerequisites

\- Docker Desktop

\- Docker Compose



\### Steps



1\. Clone the repository:



```bash

git clone YOUR\_GITHUB\_REPOSITORY\_URL

```



2\. Enter the project folder:



```bash

cd FindIt

```



3\. Build and start the containers:



```bash

docker compose up -d --build

```



4\. Open the application:



```text

http://localhost

```



5\. Check backend health:



```text

http://localhost/api/health

```



\### Stop the application



```bash

docker compose down

```



\## Environment Variables



The backend uses environment variables for its port and MongoDB connection.



See `server/.env.example` for the example configuration.



\## Project Goal



The goal of FindIt is to develop a practical Lost and Found platform while implementing containerization, cloud deployment, and automated CI/CD practices.



\## Author



Esther Ann Santhosh




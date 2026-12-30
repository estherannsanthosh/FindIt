# FindIt — Lost and Found Management System

FindIt is a full-stack web application designed to help people report, search, and recover lost and found items.

The application provides a centralized platform where users can report lost or found belongings, browse listings, and search for specific items.

## Live Application

**Website:** http://3.26.166.160

**GitHub Repository:** https://github.com/estherannsanthosh/FindIt

## Features

- Report lost and found items.
- Browse all reported items.
- Search by item name, description, or location.
- Filter items by Lost or Found.
- Delete item listings.
- Responsive user interface.
- Backend API health monitoring.

## Tech Stack

**Frontend**
- React.js
- Vite
- JavaScript
- CSS

**Backend**
- Node.js
- Express.js
- Mongoose

**Database**
- MongoDB

**DevOps and Cloud**
- Docker
- Docker Compose
- Nginx
- Git and GitHub
- AWS EC2
- AWS Systems Manager (SSM)
- AWS IAM and OpenID Connect (OIDC)
- GitHub Actions CI/CD

## Project Architecture

FindIt uses a containerized architecture with three main services:

1. **Frontend:** React application served through Nginx.
2. **Backend:** Node.js and Express REST API.
3. **Database:** MongoDB with persistent Docker volume storage.

Nginx acts as a reverse proxy and forwards API requests to the backend.

Docker Compose manages the containers and their private network.

## Project Structure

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
├── .github/
│   └── workflows/
│       └── deploy.yml
├── docker-compose.yml
├── .gitignore
└── README.md
```

## Run Using Docker

### Prerequisites

- Docker Desktop
- Docker Compose
- Git

### Steps

1. Clone the repository:

```bash
git clone https://github.com/estherannsanthosh/FindIt.git
```

2. Enter the project folder:

```bash
cd FindIt
```

3. Build and start the containers:

```bash
docker compose up -d --build
```

4. Open the application:

```text
http://localhost
```

5. Check backend health:

```text
http://localhost/api/health
```

### Stop the application

```bash
docker compose down
```

## AWS Deployment

FindIt is deployed on an AWS EC2 Ubuntu instance.

- AWS EC2 hosts the application.
- Docker Compose runs the frontend, backend, and MongoDB containers.
- Nginx handles incoming HTTP requests and API routing.
- MongoDB uses persistent Docker volume storage.
- AWS security groups control network access.

**Live URL:** http://3.26.166.160

## CI/CD Pipeline

FindIt uses GitHub Actions to automate deployment.

The pipeline is triggered whenever changes are pushed to the `main` branch.

### Deployment workflow

1. A developer pushes changes to GitHub.
2. GitHub Actions starts the deployment workflow.
3. AWS credentials are configured using OIDC authentication.
4. AWS Systems Manager sends a deployment command to the EC2 instance.
5. The EC2 instance pulls the latest code from GitHub.
6. Docker Compose rebuilds and restarts the application services.
7. A health check verifies that the backend is responding.

This enables automated deployment without manually connecting to the EC2 instance for every code update.

## Environment Variables

The backend uses environment variables for its port and MongoDB connection.

See `server/.env.example` for the example configuration.

Sensitive environment files and credentials are excluded from Git using `.gitignore`.

## Project Goal

The goal of FindIt is to develop a practical Lost and Found management platform while gaining hands-on experience with full-stack development, containerization, cloud infrastructure, and automated CI/CD deployment.

## Author

**Esther Ann Santhosh**
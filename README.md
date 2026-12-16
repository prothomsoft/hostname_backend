# hostname_backend

Node.js/Express backend serving on port 5000.

## Prerequisites

[Install Docker](https://docs.docker.com/get-docker/) on your machine.

Copy `.env.example` to `.env` and fill in your values before running:

```bash
cp backend/.env.example backend/.env
```

---

## Build

### Standard build (Linux / Intel Mac)

```bash
docker build -t backend-docker-dev .
```

### Apple Silicon (M1/M2/M3/M4) — build for Lightsail (linux/amd64)

Lightsail instances run on x86. On Apple Silicon you must cross-compile:

```bash
docker buildx create --use
docker buildx build --platform linux/amd64 -t backend-docker-dev . --load
```

### Run locally on Apple Silicon (native arm64, faster for local testing)

```bash
docker buildx build --platform linux/arm64 -t backend-docker-arm . --load
docker run -p 5000:5000 --env-file backend/.env backend-docker-arm
```

If port 5000 is busy:

```bash
lsof -ti :5000 | xargs kill -9
```

---

## Run locally

```bash
docker run -p 5000:5000 --env-file backend/.env backend-docker-dev
```

---

## Deploy to Lightsail

### 1. Save the image to a tar file (always use linux/amd64 for Lightsail)

```bash
docker save -o backend-docker-dev.tar backend-docker-dev
```

### 2. Copy the tar to your Lightsail instance

```bash
scp backend-docker-dev.tar user@<lightsail-ip>:~/
```

### 3. On the Lightsail instance — load and run

```bash
ssh user@<lightsail-ip>
docker load -i ~/backend-docker-dev.tar
docker-compose up -d
```

---

## Other useful commands

```bash
sudo su
cd hostname_backend
docker-compose stop
docker-compose down
docker images
docker rmi <IMAGE_ID>
docker load -i backend-docker-dev.tar
docker-compose up -d
```

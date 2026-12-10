# Examen Final – CI/CD de Next.js con GitHub Actions, Docker Hub y OCI

Página Next.js que muestra la **IP pública** del servidor OCI y el **resultado del pipeline**.
Cada push a `dev` o `main` ejecuta el pipeline [`.github/workflows/ci-cd.yml`](.github/workflows/ci-cd.yml):

```
push ──► 1. Test (Jest) + build ──► 2. Imagen a Docker Hub ──► 3. docker compose en OCI ──► 4. Resumen (IP + resultados)
```

| Rama   | Tag de imagen | Ambiente   | URL                        |
|--------|---------------|------------|----------------------------|
| `dev`  | `:dev`        | staging    | `http://<IP_OCI>:8080`     |
| `main` | `:latest`     | production | `http://<IP_OCI>` (puerto 80) |

Los Pull Requests hacia `dev`/`main` solo ejecutan test + build (no publican ni despliegan).

## Estructura

| Archivo | Descripción |
|---|---|
| `app/page.jsx` | Página principal (IP pública, ambiente, commit, resultado del test) |
| `app/api/health/route.js` | Health check usado por el pipeline |
| `__tests__/home.test.jsx` | Test automatizado (Jest + Testing Library) |
| `Dockerfile` | Imagen multi-etapa (Next.js standalone, usuario no root) |
| `docker-compose.yml` | Levanta el contenedor en local y en OCI |
| `scripts/setup-oci.sh` | Prepara la VM de OCI (Docker + firewall) |

## Ejecutar en local

```bash
npm ci
npm test              # test automatizado
npm run dev           # http://localhost:3000
docker compose up --build   # versión en contenedor
```

## Configuración (una sola vez)

### 1. Docker Hub
Crear un *Access Token* en Docker Hub → Account Settings → Personal access tokens (Read & Write).

### 2. VM en Oracle Cloud (OCI)
1. Crear una instancia **Ubuntu** (Always Free sirve) con IP pública y tu llave SSH.
2. En la **Security List** de la VCN agregar reglas de *Ingress* TCP para `0.0.0.0/0` en los puertos **80** y **8080**.
3. Copiar y ejecutar el script en la VM:
   ```bash
   scp scripts/setup-oci.sh ubuntu@<IP_OCI>:~
   ssh ubuntu@<IP_OCI> "bash setup-oci.sh"
   ```

### 3. GitHub (Settings → Secrets and variables → Actions)

| Tipo | Nombre | Valor |
|---|---|---|
| **Variable** | `DOCKERHUB_USERNAME` | usuario de Docker Hub |
| Secret | `DOCKERHUB_TOKEN` | access token de Docker Hub |
| Secret | `OCI_USER` | `ubuntu` (u `opc` en Oracle Linux) |
| Secret | `OCI_SSH_KEY` | contenido de la llave **privada** SSH de la VM |
| **Variable** | `OCI_HOST` | IP pública de la VM |

> `OCI_HOST` y `DOCKERHUB_USERNAME` van como *Variables* (no Secrets) para que la IP y el nombre de la imagen se muestren en el resumen del pipeline; los secrets aparecen como `***`.

La imagen en Docker Hub debe ser **pública** (por defecto lo es) para que la VM pueda hacer `docker compose pull` sin login.

### 4. Ramas dev y main

```bash
git init -b main
git add .
git commit -m "Pipeline CI/CD Next.js + Docker + OCI"
git remote add origin https://github.com/<usuario>/<repo>.git
git push -u origin main
git checkout -b dev
git push -u origin dev
```

Flujo de trabajo: desarrollar en `dev` (despliega a staging :8080) → abrir PR `dev → main` (corre el test) → merge a `main` (despliega a producción :80).

## Resultado de la automatización

En **Actions → (ejecución) → Summary** el job *Resultado de la automatización* muestra:
- tabla con el resultado de cada etapa (test, Docker Hub, deploy),
- **IP pública del servidor OCI** y la URL de la página desplegada,
- salida del test de Jest y los tags de imagen publicados.

La propia página desplegada también muestra la IP pública, rama, commit, fecha de despliegue, resultado del test y un enlace a la ejecución del pipeline.

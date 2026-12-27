# 3d-ingestion-catalog
A RESTful API for querying 3d metadata

The Catalog service is responsible for managing and providing metadata for models within the system. It serves as a central repository of information about various models, allowing users to easily discover and access the metadata associated with each model.

Requires Node.js 24 (see `.nvmrc`).

----------------------------------------

## Configuration
Configuration is loaded with [`@map-colonies/config`](https://github.com/MapColonies/config). Without a config server, run with `CONFIG_OFFLINE_MODE=true` and the values come from `config/*.json` and environment variables.

Database environment variables:

| Variable | Config key |
| --- | --- |
| `DB_HOST` | `db.host` |
| `DB_PORT` | `db.port` |
| `DB_USERNAME` | `db.username` |
| `DB_PASSWORD` | `db.password` |
| `DB_NAME` | `db.database` |
| `DB_ENABLE_SSL_AUTH` | `db.ssl.enabled` |
| `DB_CA_PATH` | `db.ssl.ca` |
| `DB_CERT_PATH` | `db.ssl.cert` |
| `DB_KEY_PATH` | `db.ssl.key` |

----------------------------------------

## Run Migrations
Run migrations before you start the app. The service doesn't create or change tables on startup.

## Migrations Development
* Update metadata file or change DB details (fakeDB for example)
* npm run migration:create

### Shell
Run the following command:

```sh
npm run migration:run
```

### Docker
Build the migrations image:

```sh
docker build -t 3d-ingestion-catalog-migrations:latest -f migrations.Dockerfile .
```
Run image:
```sh
docker run -it --rm --network host 3d-ingestion-catalog-migrations:latest
```

If you want to change the connection properties you can do it via either:
1. Env variables
2. Inject a config file based on your environment

Via env variables:
```sh
docker run -it -e DB_USERNAME=VALUE -e DB_PASSWORD=VALUE -e DB_NAME=VALUE -e DB_HOST=VALUE -e DB_PORT=VALUE --rm --network host 3d-ingestion-catalog-migrations:latest
```

Via injecting a config file, assuming you want to run the migrations on your production:

production.json:
```json
{
  "db": {
    "host": "localhost",
    "port": 5432,
    "username": "postgres",
    "password": "postgres",
    "database": "catalog",
    "ssl": {
      "enabled": false
    }
  }
}
```
```sh
docker run -it --rm -e NODE_ENV=production --network host -v /path/to/production.json:/usr/app/config/production.json 3d-ingestion-catalog-migrations:latest
```
-------------------------------------------------------

## Build and Run

```sh
npm install
npm run start:dev
```

## Test
The integration tests start the PostGIS container from `docker-compose.yml` on port 5433, run the migrations on it, and stop it when they finish.

```sh
npm test
```

### Integration:
```sh
npm run test:integration
```

### Unit:
```sh
npm run test:unit
```

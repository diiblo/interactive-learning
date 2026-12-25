import sql from 'mssql';
import { ADVENTURE_WORKS } from './sql-policy.mjs';

const USERS = { readonly: 'cours_lecture', write: 'cours_pratique' };

function requireIsolatedDatabase(database) {
  return `
  IF DB_NAME() <> N'${database}' OR EXISTS (
    SELECT 1 FROM sys.databases WHERE database_id = DB_ID()
      AND (is_trustworthy_on = 1 OR is_db_chaining_on = 1)
  ) OR EXISTS (
    SELECT 1 FROM sys.configurations WHERE name = N'cross db ownership chaining' AND value_in_use = 1
  ) THROW 51000, N'Le bac à sable exige TRUSTWORTHY et DB_CHAINING désactivés.', 1;`;
}

export const FIXTURES = `${requireIsolatedDatabase('Boutique')}

  IF DATABASE_PRINCIPAL_ID('analyste') IS NULL CREATE USER analyste WITHOUT LOGIN WITH DEFAULT_SCHEMA = dbo;
  IF DATABASE_PRINCIPAL_ID('${USERS.readonly}') IS NULL
  BEGIN
    CREATE USER ${USERS.readonly} WITHOUT LOGIN WITH DEFAULT_SCHEMA = dbo;
    GRANT SELECT, VIEW DEFINITION ON SCHEMA::dbo TO ${USERS.readonly};
  END;
  IF DATABASE_PRINCIPAL_ID('${USERS.write}') IS NULL
  BEGIN
    CREATE USER ${USERS.write} WITHOUT LOGIN WITH DEFAULT_SCHEMA = dbo;
    GRANT CONTROL ON SCHEMA::dbo TO ${USERS.write};
    GRANT CREATE TABLE, CREATE VIEW, CREATE PROCEDURE, CREATE FUNCTION, CREATE ROLE TO ${USERS.write};
  END;`;

const ADVENTURE_WORKS_READER = 'cours_vault_lbd_lecture';
const ADVENTURE_WORKS_FIXTURES = `${requireIsolatedDatabase(ADVENTURE_WORKS)}
  IF DATABASE_PRINCIPAL_ID('${ADVENTURE_WORKS_READER}') IS NULL
  BEGIN
    SET XACT_ABORT ON;
    BEGIN TRANSACTION;
    CREATE USER ${ADVENTURE_WORKS_READER} WITHOUT LOGIN;
    GRANT SELECT TO ${ADVENTURE_WORKS_READER};
    DENY INSERT, UPDATE, DELETE, EXECUTE TO ${ADVENTURE_WORKS_READER};
    COMMIT TRANSACTION;
  END;
  EXECUTE AS USER = '${ADVENTURE_WORKS_READER}' WITH NO REVERT;`;

export async function restrictAdventureWorksSession(session) {
  await session.request().batch(ADVENTURE_WORKS_FIXTURES);
}

export async function withSession(config, operation, Pool = sql.ConnectionPool, Request = sql.Request) {
  const pool = new Pool(config);
  pool.on('error', () => {}); // Request errors are handled by the route awaiting the request.
  try {
    await pool.connect();
    const connection = await pool.acquire(null);
    try {
      // GO, temporary objects and EXECUTE AS must stay on the same physical session.
      const parent = {
        connected: true,
        config: pool.config,
        acquire: (_request, callback) => callback(null, connection, pool.config),
        release: () => {},
      };
      return await operation({ request: () => new Request(parent) });
    } finally {
      connection.close();
      pool.release(connection);
    }
  } finally {
    await pool.close();
  }
}

export async function restrictSession(session, access) {
  const user = USERS[access];
  if (!user) throw new Error('Profil SQL inconnu.');
  await session.request().batch(`EXECUTE AS USER = '${user}' WITH NO REVERT;`);
}

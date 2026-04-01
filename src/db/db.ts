//local
import sql from 'mssql'

const config: sql.config = {
  user: 'sa',
  password: 'Amrit@254',
  server: 'localhost',
  database: 'DeeDB',
  connectionTimeout: 15000,
  requestTimeout: 15000,
        pool: {
            max: 10,
            min: 0,
            idleTimeoutMillis: 30000
        },
  options: {
    encrypt: true,
    trustServerCertificate: true,
  },
}

export const poolPromise = new sql.ConnectionPool(config)
  .connect()
  .then(pool => {
    console.log('Connected to MSSQL database');
    return pool;
  })
  .catch(err => {
    console.error('Database Connection Failed!', err);
    throw err
  })

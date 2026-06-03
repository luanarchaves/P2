import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('gastos.db');

function execSqlAsync(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        sql,
        params,
        (_, result) => resolve(result),
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });
}

export function createTable() {
  return execSqlAsync(`
    CREATE TABLE IF NOT EXISTS gastos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      descricao TEXT,
      categoria TEXT,
      valor REAL,
      data TEXT
    );
  `);
}

export function insertExpense(despesa) {
  return execSqlAsync(
    `INSERT INTO gastos (descricao,categoria,valor,data)
     VALUES (?,?,?,?)`,
    [
      despesa.descricao,
      despesa.categoria,
      despesa.valor,
      despesa.data
    ]
  );
}

export async function getExpenses() {
  const result = await execSqlAsync(
    'SELECT * FROM gastos ORDER BY id DESC'
  );
  const rows = result.rows;
  const data = [];

  for (let i = 0; i < rows.length; i += 1) {
    data.push(rows.item(i));
  }

  return data;
}

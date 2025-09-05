const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Digo86506430',
  database: 'logiflex'
});

// Conecta no banco
db.connect((err) => {
  if (err) {
    console.error('Erro ao conectar no banco:', err);
  } else {
    console.log('Conectado ao banco de dados MySQL!');
  }
});


module.exports = db;

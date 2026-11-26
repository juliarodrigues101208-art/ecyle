// ============================================================
// Teste rapido de conexao com o Supabase.
// Uso (dentro da pasta backend):  npm run testar-banco
// ============================================================
require('dotenv').config();
const { Pool } = require('pg');
const { dicaErroBanco } = require('../src/config/dicas-banco');

const url = process.env.DATABASE_URL || '';
// Mostra a URI escondendo a senha, para conferir usuario e endereco.
const urlSegura = url.replace(/:\/\/([^:]+):([^@]*)@/, '://$1:****@');
console.log('DATABASE_URL lida do .env:', urlSegura || '(vazia)');

if (!url) {
  console.log('\nERRO: DATABASE_URL vazia.');
  console.log('DICA:', dicaErroBanco({}));
  process.exit(1);
}

const pool = new Pool({
  connectionString: url,
  ssl: process.env.DB_SSL === 'false' ? false : { rejectUnauthorized: false },
  connectionTimeoutMillis: 10000,
});

(async () => {
  try {
    const r = await pool.query('SELECT current_user AS usuario, NOW() AS agora');
    console.log('\nOK! Conectou no banco como', r.rows[0].usuario);
    const t = await pool.query('SELECT COUNT(*)::int AS total FROM usuarios');
    console.log('OK! Tabela usuarios encontrada com', t.rows[0].total, 'registro(s).');
    console.log('\nTudo certo: pode rodar npm start.');
  } catch (err) {
    console.log('\nERRO:', err.message, err.code ? `(codigo ${err.code})` : '');
    const dica = dicaErroBanco(err);
    if (dica) console.log('DICA:', dica);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
})();

// ============================================================
// Traduz os erros de conexao mais comuns com o Supabase
// em uma dica em portugues (usado no log da API e no teste).
// ============================================================
function dicaErroBanco(err) {
  const msg = String((err && err.message) || '').toLowerCase();
  const code = err && err.code;

  if (msg.includes('tenant or user not found')) {
    return 'Usuario ou endereco da DATABASE_URL errados. Copie de novo a URI inteira em Connect > Session pooler. ' +
      'O usuario tem que ser "postgres.SEU-PROJETO" (com ponto), e nao so "postgres".';
  }
  if (msg.includes('password authentication failed')) {
    return 'Senha errada na DATABASE_URL. Confira se tirou os colchetes [ ] e se a senha nao tem simbolos (@ # / ? %). ' +
      'Se precisar, troque a senha em Project Settings > Database e cole a nova.';
  }
  if (msg.includes('max client') || msg.includes('too many') || code === 'EMAXCONNSESSION') {
    return 'Conexoes demais abertas. Feche outros terminais com a API ligada (Ctrl+C) e espere 1 minuto.';
  }
  if (code === 'ENOTFOUND' || code === 'EAI_AGAIN') {
    return 'Endereco do banco nao encontrado. Confira a internet e se a URI e a do Session pooler (termina em pooler.supabase.com).';
  }
  if (code === 'ETIMEDOUT' || code === 'ECONNREFUSED' || msg.includes('timeout')) {
    return 'O banco nao respondeu. A rede pode estar bloqueando a porta. Teste em outra rede (ex.: roteador do celular).';
  }
  if (code === '42P01') {
    return 'Tabela nao existe. Rode banco/01_create_tables.sql e banco/02_inserts_teste.sql no SQL Editor do Supabase.';
  }
  if (!process.env.DATABASE_URL) {
    return 'DATABASE_URL vazia. O arquivo tem que se chamar .env e ficar dentro da pasta backend.';
  }
  return null;
}

module.exports = { dicaErroBanco };

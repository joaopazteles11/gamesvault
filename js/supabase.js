// ============================================================
//  CONFIGURAÇÃO SUPABASE — edite apenas estas duas constantes
// ============================================================
const SUPABASE_URL = 'https://SEU_PROJETO.supabase.co';
const SUPABASE_ANON_KEY = 'SUA_ANON_KEY';

const { createClient } = supabase;
const db = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

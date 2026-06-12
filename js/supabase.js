// ============================================================
//  CONFIGURAÇÃO SUPABASE — edite apenas estas duas constantes
// ============================================================
const SUPABASE_URL = 'https://evszcfwhqtovtywctnkb.supabase.co/rest/v1/';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV2c3pjZndocXRvdnR5d2N0bmtiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODExMjU1MTIsImV4cCI6MjA5NjcwMTUxMn0.UGe9ebNCE2HIlAu7m805AqYk7nkOFdwxY8cP9GiAzWE';


// Validação na inicialização
if (SUPABASE_URL.includes('SEU_PROJETO') || SUPABASE_ANON_KEY.includes('SUA_ANON_KEY')) {
  console.error('[GameVault] ATENÇÃO: Configure SUPABASE_URL e SUPABASE_ANON_KEY em js/supabase.js');
}

const { createClient } = supabase;
const db = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ============================================================
//  CONFIGURAÇÃO SUPABASE
//  ATENÇÃO: A URL deve ser APENAS o domínio base, sem /rest/v1/
// ============================================================
const SUPABASE_URL     = 'https://evszcfwhqtovtywctnkb.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV2c3pjZndocXRvdnR5d2N0bmtiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODExMjU1MTIsImV4cCI6MjA5NjcwMTUxMn0.UGe9ebNCE2HIlAu7m805AqYk7nkOFdwxY8cP9GiAzWE';

const { createClient } = supabase;
const db = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

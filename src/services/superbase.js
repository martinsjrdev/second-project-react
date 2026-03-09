import { createClient } from "@supabase/supabase-js";

// Aqui ele puxa as chaves que você guardou no seu arquivo .env.local
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Cria a conexão e exporta para você poder usá-la em qualquer tela do projeto
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

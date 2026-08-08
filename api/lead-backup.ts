export const config = {
  runtime: 'edge',
};

// Fallback temporario: o INSERT direto no Supabase (via anon key) esta bloqueado
// por um bug de RLS/Data API (leitura funciona, escrita nao - confirmado em
// 2026-08). Ate o Igor resolver isso no projeto, este endpoint so registra o
// lead no log da funcao (Vercel -> Deployments -> Functions -> Logs), pra nao
// perder ninguem que se inscrever no meio do caminho. Remover quando o insert
// direto no Supabase voltar a funcionar.
export default async function handler(req: Request) {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const body = await req.json();
    const { nome, whatsapp, turma } = body;

    console.log(
      'LEAD_BACKUP_SP18',
      JSON.stringify({
        nome,
        whatsapp,
        turma,
        recebido_em: new Date().toISOString(),
      })
    );

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error: any) {
    console.error('LEAD_BACKUP_SP18_ERROR', error.message);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

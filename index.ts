// Deploy as a Supabase Edge Function. Set ADMIN_BOOTSTRAP_SECRET and
// SUPABASE_SERVICE_ROLE_KEY as server-side secrets. Never expose either to the browser.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  const supplied = req.headers.get("x-bootstrap-secret") ?? "";
  const expected = Deno.env.get("ADMIN_BOOTSTRAP_SECRET") ?? "";
  if (!expected || supplied !== expected) return new Response("Unauthorized", { status: 401 });

  const { email, password } = await req.json();
  if (email !== "chargepointplus@gmail.com" || typeof password !== "string" || password.length < 14) {
    return new Response("Invalid administrator details. Use the designated email and a password of at least 14 characters.", { status: 400 });
  }

  const admin = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    { auth: { autoRefreshToken: false, persistSession: false } },
  );

  const { data, error } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });
  if (error) return Response.json({ error: error.message }, { status: 400 });

  const { error: roleError } = await admin.from("admin_users").insert({
    user_id: data.user.id,
    email,
  });
  if (roleError) return Response.json({ error: roleError.message }, { status: 500 });

  return Response.json({ success: true, email: data.user.email });
});

export const prerender = false;

export const POST = async ({ request, cookies }) => {
  // Cross-origin Capacitor requests need SameSite=None for cookies to work
  const origin = request.headers.get("Origin") || "";
  const isCrossOrigin = origin === "https://localhost" || origin === "capacitor://localhost";

  const isLocalhost = new URL(request.url).hostname === "localhost";
  const clearOpts = {
    path: "/",
    httpOnly: true,
    secure: isCrossOrigin ? true : !isLocalhost,
    sameSite: isCrossOrigin ? "none" : "lax",
    maxAge: 0,
  };

  cookies.set("access_token", "", clearOpts);
  cookies.set("refresh_token", "", clearOpts);
  cookies.set("vf_region", "", { ...clearOpts, httpOnly: false });

  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
};

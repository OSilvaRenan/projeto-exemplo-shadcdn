import { NextRequest, NextResponse } from "next/server";
import * as jose from "jose";

interface Token {
  Usuario: string;
  Senha: string;
  Dominio: string;
}


export async function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  const cookie = req.cookies.get("token")?.value;
  const authQuery = url.searchParams.get("auth");

  const secret = new TextEncoder().encode("Arqd7sn3eClbxtsa39RKDUfslUJTPjgN5q2Lxow3H1lInWpz5LqVaYD7Ql6pS7rrGlX4Hy8aT51TvOqnX+XagQ==");
  const issuer = "Versa.Admin";
  const audience = "Versa";

  try {
    if (authQuery) {
      const tokenString = decodeURIComponent(authQuery.trim());

      // Valida o JWT 
      const { payload } = await jose.jwtVerify(tokenString, secret, {
        issuer,
        audience,
      });

      console.log("Token JWT válido:", payload);

      if (!cookie) {
        url.search = "";
        const response = NextResponse.redirect(url);
        response.cookies.set("token", tokenString, {
          httpOnly: true,
          // secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          path: "/",
        });
        return response;
      }

      return NextResponse.next();
    }

    if (cookie) {
      await jose.jwtVerify(cookie, secret, { issuer, audience });
      return NextResponse.next();
    }

    return NextResponse.redirect("http://localhost:3000/?redirectUrl=" + url.href);
  } catch (error) {
    console.error("Erro ao validar token JWT:", error);
    return NextResponse.redirect("http://localhost:3000/?redirectUrl=" + url.href);
  }
}


export const config = {
  matcher: "/:path*",
};
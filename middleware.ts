import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

interface Token {
  Usuario: string;
  Senha: string;
  Dominio: string;
}

export function middleware(req: NextRequest) {
  const urlParams = new URLSearchParams(req.nextUrl.search);
  const url = req.nextUrl.clone();
  const cookie = req.cookies.get("token")?.value;

  const authQuery = urlParams.get("auth");

  if (authQuery?.startsWith("Bearer ")) {
    try {
      const tokenString = decodeURIComponent(authQuery.replace("Bearer ", "").trim());
      const token: Token = JSON.parse(tokenString);

      if (token.Dominio != '' && token.Usuario != '' && token.Senha != '' && cookie == undefined) {
        console.log(url);
        url.search = '';
        const response = NextResponse.redirect(url);
        response.cookies.set("token", tokenString);
        response.headers.set("token", tokenString);
        return response;
      } else if (token.Dominio != '' && token.Usuario != '' && token.Senha != '' && cookie != null) {
        const response = NextResponse.next();
        return response;
      } else {
        return NextResponse.redirect("http://localhost:3000/?redirectUrl=" + url.href);
      }
    } catch (error) {
      console.error("Erro ao analisar token:", error);
    }
  }
  if (cookie == null) {
    return NextResponse.redirect("http://localhost:3000/?redirectUrl=" + url.href);
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/:path*",
};
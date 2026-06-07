import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { decodeJwtPayload, isTokenExpired } from "@/lib/auth/token";
import { generatePortfolioPdf } from "@/lib/pdf";
import { fetchPortfolioByAccountId } from "@/lib/supabase/portfolio";

export async function GET() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("sb-access-token")?.value ?? "";

  if (!accessToken) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const payload = decodeJwtPayload(accessToken);

  if (
    !payload?.sub ||
    typeof payload.sub !== "string" ||
    isTokenExpired(payload)
  ) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const portfolio = await fetchPortfolioByAccountId(payload.sub, {
    requirePublic: false,
  });

  if (!portfolio) {
    return NextResponse.json(
      { message: "Portfolio not found" },
      { status: 404 },
    );
  }

  const pdfBytes = await generatePortfolioPdf(portfolio);
  const rawName =
    portfolio.profile.name || portfolio.settings.domain || "portfolio";
  const safeName = rawName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  const fileName = `linked-${safeName || "portfolio"}.pdf`;
  const pdfBuffer = Buffer.from(pdfBytes);

  return new Response(pdfBuffer, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${fileName}"`,
    },
  });
}

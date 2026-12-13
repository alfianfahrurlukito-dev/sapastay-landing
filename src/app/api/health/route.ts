import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    status: "ok",
    service: "whatsapp-hotel-ai",
    checks: {
      metaWebhookConfigured: Boolean(process.env.META_APP_SECRET && process.env.META_VERIFY_TOKEN),
      aiGatewayConfigured: Boolean(process.env.AI_GATEWAY_URL),
      databaseConfigured: Boolean(process.env.DATABASE_URL),
    },
  });
}

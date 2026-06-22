import { NextResponse } from "next/server";

const HCAPTCHA_SECRET = process.env.HCAPTCHA_SECRET;
const DASHBOARD_PASSWORD = process.env.DASHBOARD_PASSWORD || "sales-brain-password";

const verifyCaptcha = async (token: string) => {
  if (!HCAPTCHA_SECRET) {
    return { success: false, message: "HCAPTCHA_SECRET is not configured." };
  }

  const formBody = new URLSearchParams({
    secret: HCAPTCHA_SECRET,
    response: token,
  });

  const verifyResponse = await fetch("https://hcaptcha.com/siteverify", {
    method: "POST",
    body: formBody,
  });

  if (!verifyResponse.ok) {
    return { success: false, message: "Unable to reach hCaptcha verification service." };
  }

  const data = await verifyResponse.json();
  return {
    success: data.success === true,
    message: data["error-codes"]?.join(", ") || "Captcha verification failed.",
  };
};

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body || typeof body !== "object") {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  const { password, token } = body as { password?: string; token?: string };

  if (!password || !token) {
    return NextResponse.json({ message: "Password and hCaptcha token are required." }, { status: 400 });
  }

  const captchaResult = await verifyCaptcha(token);
  if (!captchaResult.success) {
    return NextResponse.json({ message: captchaResult.message || "Captcha verification failed." }, { status: 401 });
  }

  if (password !== DASHBOARD_PASSWORD) {
    return NextResponse.json({ message: "Incorrect dashboard password." }, { status: 401 });
  }

  return NextResponse.json({ status: "ok" }, { status: 200 });
}

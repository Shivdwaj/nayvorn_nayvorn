import { NextResponse } from "next/server";

interface ContactPayload {
  fullName?: string;
  workEmail?: string;
  organization?: string;
  role?: string;
  inquiryType?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const fullName = body.fullName?.trim() ?? "";
    const workEmail = body.workEmail?.trim() ?? "";
    const organization = body.organization?.trim() ?? "";
    const inquiryType = body.inquiryType?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    const fieldErrors: Record<string, string> = {};

    if (fullName.length < 2) {
      fieldErrors.fullName = "Please enter your full name.";
    }
    if (!EMAIL_RE.test(workEmail)) {
      fieldErrors.workEmail = "Please enter a valid work email address.";
    }
    if (organization.length < 2) {
      fieldErrors.organization = "Please enter your organization name.";
    }
    if (!inquiryType) {
      fieldErrors.inquiryType = "Please select an inquiry topic.";
    }
    if (message.length < 15) {
      fieldErrors.message =
        "Please provide at least 15 characters describing your security requirements.";
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        { ok: false, error: "Validation failed.", fieldErrors },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId: `NV-${Date.now().toString(36).toUpperCase()}`,
        message:
          "Your inquiry has been received by the Nayvorn team. We will review your request and follow up promptly.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

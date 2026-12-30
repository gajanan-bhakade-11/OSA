import { NextRequest, NextResponse } from "next/server";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

interface EnquiryPayload {
  studentName: string;
  parentName: string;
  mobile: string;
  email?: string;
  currentClass: string;
  interestedCourse: string;
  preferredBatch: string;
  message?: string;
}

interface StoredEnquiry extends EnquiryPayload {
  referenceId: string;
  submittedAt: string;
  forwardedToWebhook: boolean;
}

const VALID_CLASSES = ["Class 10", "Class 11", "Class 12", "Dropper / Repeat"];
const VALID_COURSES = ["MHT-CET", "JEE", "NEET"];
const VALID_BATCHES = ["Morning Batch", "Afternoon Batch", "Evening Batch", "Weekend Batch"];

function validateEnquiry(body: unknown): { valid: true; data: EnquiryPayload } | { valid: false; errors: Record<string, string> } {
  if (!body || typeof body !== "object") {
    return { valid: false, errors: { form: "Invalid request payload." } };
  }

  const raw = body as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const studentName = typeof raw.studentName === "string" ? raw.studentName.trim() : "";
  const parentName = typeof raw.parentName === "string" ? raw.parentName.trim() : "";
  const mobileRaw = typeof raw.mobile === "string" ? raw.mobile.replace(/\D/g, "") : "";
  const mobile = mobileRaw.startsWith("91") && mobileRaw.length === 12 ? mobileRaw.slice(2) : mobileRaw;
  const email = typeof raw.email === "string" ? raw.email.trim() : "";
  const currentClass = typeof raw.currentClass === "string" ? raw.currentClass.trim() : "";
  const interestedCourse =
    typeof raw.interestedCourse === "string" ? raw.interestedCourse.trim() : "";
  const preferredBatch = typeof raw.preferredBatch === "string" ? raw.preferredBatch.trim() : "";
  const message = typeof raw.message === "string" ? raw.message.trim().slice(0, 1000) : "";

  if (studentName.length < 2) {
    errors.studentName = "Please enter the student's full name.";
  }
  if (parentName.length < 2) {
    errors.parentName = "Please enter the parent/guardian's name.";
  }
  if (!/^[6-9]\d{9}$/.test(mobile)) {
    errors.mobile = "Please enter a valid 10-digit Indian mobile number.";
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!VALID_CLASSES.includes(currentClass)) {
    errors.currentClass = "Please select the student's current class.";
  }
  if (!VALID_COURSES.includes(interestedCourse)) {
    errors.interestedCourse = "Please select an interested course.";
  }
  if (!VALID_BATCHES.includes(preferredBatch)) {
    errors.preferredBatch = "Please select a preferred batch.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: {
      studentName,
      parentName,
      mobile,
      email,
      currentClass,
      interestedCourse,
      preferredBatch,
      message,
    },
  };
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const validation = validateEnquiry(body);
  if (!validation.valid) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please correct the highlighted fields.",
        fieldErrors: validation.errors,
      },
      { status: 400 }
    );
  }

  const referenceId = `OSA-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${crypto
    .randomBytes(2)
    .toString("hex")
    .toUpperCase()}`;

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  const enableLocalStore = process.env.ENABLE_LOCAL_ENQUIRY_STORE !== "false";

  let forwardedToWebhook = false;
  let storedLocally = false;

  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceId,
          submittedAt: new Date().toISOString(),
          ...validation.data,
        }),
      });
      if (res.ok) {
        forwardedToWebhook = true;
      }
    } catch {
      forwardedToWebhook = false;
    }
  }

  if (enableLocalStore) {
    try {
      const dataDir = path.join(process.cwd(), "data");
      const filePath = path.join(dataDir, "enquiries.json");
      await mkdir(dataDir, { recursive: true });

      let existing: StoredEnquiry[] = [];
      try {
        const content = await readFile(filePath, "utf8");
        const parsed = JSON.parse(content);
        if (Array.isArray(parsed)) {
          existing = parsed;
        }
      } catch {
        existing = [];
      }

      const record: StoredEnquiry = {
        referenceId,
        submittedAt: new Date().toISOString(),
        forwardedToWebhook,
        ...validation.data,
      };

      existing.push(record);
      await writeFile(filePath, JSON.stringify(existing, null, 2), "utf8");
      storedLocally = true;
    } catch {
      storedLocally = false;
    }
  }

  if (!forwardedToWebhook && !storedLocally) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Enquiry persistence is not configured or writable in this hosting environment. Please reach out directly via WhatsApp or phone.",
      },
      { status: 503 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      referenceId,
      message: "Your enquiry has been recorded by Octopus Science Academy.",
    },
    { status: 201 }
  );
}

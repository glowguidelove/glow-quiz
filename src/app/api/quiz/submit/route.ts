import { NextRequest, NextResponse } from "next/server";
import { subscribeToKit, tagsForQuizAnswers } from "@/lib/kit";
import { SKIN_CONCERN_LABEL, SKIN_TYPE_LABEL } from "@/lib/quiz-kit-fields";
import { sendServerEvent, hashEmail } from "@/lib/pixel";
import type { QuizAnswers } from "@/types";

interface QuizSubmitBody {
  answers: QuizAnswers;
  email: string;
  firstName?: string;
  routineId: string;
  eventId: string;
  /** Optional capture context: quiz | footer | guide-end */
  source?: string;
  utm?: Record<string, string>;
  fbc?: string;
  fbp?: string;
}

export async function POST(request: NextRequest) {
  let body: QuizSubmitBody;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { answers, email, firstName, routineId, eventId, source, utm, fbc, fbp } =
    body;

  const trimmedFirst =
    typeof firstName === "string" ? firstName.trim().slice(0, 80) : "";
  const trimmedSource =
    typeof source === "string" ? source.trim().slice(0, 40) : "";

  if (!answers || !email || !routineId) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const hashedEmail = await hashEmail(email);

  const kitPromise = subscribeToKit({
    email,
    ...(trimmedFirst ? { firstName: trimmedFirst } : {}),
    tags: tagsForQuizAnswers(answers),
    fields: {
      skin_type: answers.skinType,
      skin_type_label: SKIN_TYPE_LABEL[answers.skinType],
      skin_concern: answers.concern,
      skin_concern_label: SKIN_CONCERN_LABEL[answers.concern],
      sensitivity: answers.sensitivity,
      age_range: answers.ageRange,
      routine_level: answers.routineLevel,
      ingredient_pref: answers.ingredientPref,
      budget: answers.budget,
      routine_id: routineId,
      ...(trimmedSource ? { source: trimmedSource } : {}),
    },
  });

  const contentName =
    trimmedSource === "footer"
      ? "footer_email_capture"
      : trimmedSource === "guide-end"
        ? "guide_email_capture"
        : "quiz_email_capture";

  const capiPromise = sendServerEvent({
    event_name: "Lead",
    event_time: Math.floor(Date.now() / 1000),
    event_id: eventId,
    event_source_url: request.headers.get("referer") ?? "",
    action_source: "website",
    user_data: {
      em: [hashedEmail],
      client_ip_address: request.headers.get("x-forwarded-for") ?? undefined,
      client_user_agent: request.headers.get("user-agent") ?? undefined,
      fbc: fbc ?? undefined,
      fbp: fbp ?? undefined,
    },
    custom_data: {
      content_name: contentName,
      skin_type: answers.skinType,
      concern: answers.concern,
      routine_id: routineId,
      ...(trimmedSource ? { signup_source: trimmedSource } : {}),
      ...utm,
    },
  });

  const [kitResult] = await Promise.all([kitPromise, capiPromise]);

  return NextResponse.json({
    success: true,
    routineId,
    kitSubscribed: kitResult.ok,
    ...(!kitResult.ok && {
      kitError: kitResult.error,
      ...(kitResult.detail ? { kitDetail: kitResult.detail } : {}),
      ...(kitResult.status != null ? { kitHttpStatus: kitResult.status } : {}),
    }),
  });
}

import type {
  Budget,
  IngredientPref,
  QuizAnswers,
  RoutineProfile,
  SkinConcern,
  SkinType,
} from "@/types";

const SKIN_TYPES: SkinType[] = [
  "oily",
  "dry",
  "combination",
  "sensitive",
  "normal",
];
const CONCERNS: SkinConcern[] = [
  "acne",
  "aging",
  "dark-spots",
  "redness",
  "dullness",
];
const BUDGETS: Budget[] = ["under-30", "30-75", "75-150", "150-plus"];

export const QUIZ_ANSWERS_KEY = "gq_quiz_answers";

export function saveQuizAnswers(answers: QuizAnswers) {
  try {
    sessionStorage.setItem(QUIZ_ANSWERS_KEY, JSON.stringify(answers));
  } catch {
    /* private mode / quota */
  }
}

export function loadQuizAnswers(): QuizAnswers | null {
  try {
    const raw = sessionStorage.getItem(QUIZ_ANSWERS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<QuizAnswers>;
    if (!parsed.skinType || !parsed.concern || !parsed.budget) return null;
    return parsed as QuizAnswers;
  } catch {
    return null;
  }
}

/** Used when someone emails a routine they opened from search, without taking the quiz. */
export function answersFromRoutine(routine: RoutineProfile): QuizAnswers {
  const tags = new Set(routine.tags);
  const skinType = SKIN_TYPES.find((t) => tags.has(t)) ?? "normal";
  const concern = CONCERNS.find((t) => tags.has(t)) ?? "dullness";
  const budget = BUDGETS.find((t) => tags.has(t)) ?? "30-75";
  const ingredientPref: IngredientPref = tags.has("clean")
    ? "clean"
    : tags.has("clinical")
      ? "clinical"
      : "no-preference";

  return {
    skinType,
    concern,
    sensitivity:
      skinType === "sensitive" || tags.has("sensitive") ? "very" : "somewhat",
    ageRange: concern === "aging" ? "45-54" : "25-34",
    routineLevel: "multi-step",
    ingredientPref,
    budget,
  };
}

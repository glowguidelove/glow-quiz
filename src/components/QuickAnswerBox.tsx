import type { QuickAnswer } from "@/data/quick-answers";

type QuickAnswerBoxProps = {
  answer: QuickAnswer;
};

export default function QuickAnswerBox({ answer }: QuickAnswerBoxProps) {
  return (
    <aside
      className="mt-6 rounded-2xl border border-primary-light/80 bg-primary-light/25 px-5 py-4 sm:px-6 sm:py-5"
      aria-labelledby="quick-answer-heading"
    >
      <p
        id="quick-answer-heading"
        className="text-xs font-semibold uppercase tracking-wide text-primary-ink"
      >
        Quick answer
      </p>
      <p className="mt-2 text-base text-foreground leading-relaxed">
        {answer.summary}
      </p>
      {answer.takeaways && answer.takeaways.length > 0 && (
        <ul className="mt-3 space-y-1.5 text-sm text-foreground/85 leading-relaxed list-disc pl-5 marker:text-primary-ink">
          {answer.takeaways.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </aside>
  );
}

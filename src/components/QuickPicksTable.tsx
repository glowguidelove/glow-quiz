import type { GuideShopProduct } from "@/data/guides";

interface QuickPicksTableProps {
  picks: GuideShopProduct[];
}

/** Server-friendly summary table for Best-of / roundup guides. */
export default function QuickPicksTable({ picks }: QuickPicksTableProps) {
  if (!picks.length) return null;

  return (
    <section className="mt-8" aria-labelledby="quick-picks-heading">
      <h2
        id="quick-picks-heading"
        className="text-2xl font-bold text-foreground"
      >
        Quick picks
      </h2>
      <p className="mt-2 text-sm text-muted">
        Editor&apos;s shortlist for this concern — shoppable starting points, not rankings.
      </p>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
        <table className="w-full min-w-[28rem] text-left text-sm">
          <thead className="bg-primary-light/40 text-foreground">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">
                Category
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Pick
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Why
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-card">
            {picks.map((pick) => (
              <tr key={`${pick.category}-${pick.name}`}>
                <td className="px-4 py-3 font-medium text-foreground align-top whitespace-nowrap">
                  {pick.category}
                </td>
                <td className="px-4 py-3 text-foreground align-top">
                  {pick.brand} {pick.name}
                </td>
                <td className="px-4 py-3 text-muted align-top">{pick.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

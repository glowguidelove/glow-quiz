import type { GuideTable } from "@/data/guides";

interface GuideSectionTableProps {
  table: GuideTable;
}

/** Server-friendly HTML table for guide comparison and routine sections. */
export default function GuideSectionTable({ table }: GuideSectionTableProps) {
  if (!table.headers.length || !table.rows.length) return null;

  return (
    <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
      <table className="w-full min-w-[36rem] text-left text-sm">
        {table.caption ? (
          <caption className="caption-bottom px-4 py-2 text-left text-xs text-muted">
            {table.caption}
          </caption>
        ) : null}
        <thead className="bg-primary-light/40 text-foreground">
          <tr>
            {table.headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="px-3 py-3 font-semibold whitespace-nowrap"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border bg-card">
          {table.rows.map((row, rowIndex) => (
            <tr key={`row-${rowIndex}-${row[0] ?? ""}`}>
              {table.headers.map((_, colIndex) => (
                <td
                  key={`cell-${rowIndex}-${colIndex}`}
                  className={
                    colIndex === 0
                      ? "px-3 py-3 font-medium text-foreground align-top"
                      : "px-3 py-3 text-muted align-top"
                  }
                >
                  {row[colIndex] ?? ""}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

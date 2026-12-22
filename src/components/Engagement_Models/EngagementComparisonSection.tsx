import SectionHeader from '@/components/Common/SectionHeader/SectionHeader';
import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
/* Same design as the service pages' "Here's why teams choose us" table:
   its stylesheet is imported read-only, the component itself is not changed. */
import table from '@/components/Industries/ComparisonTable/Comparisontable.module.css';
import theme from '@/components/About-Us/AboutTheme.module.css';
import { canRender, isDev } from '@/components/About-Us/placeholders';
import {
  engagementComparison,
  type ComparisonCell,
  type EngagementComparisonRow,
} from './content/engagement_models';
import styles from './EngagementComparisonSection.module.css';

const HEADING_ID = 'engagement-comparison-heading';

type ColumnKey = (typeof engagementComparison.columns)[number]['key'];

function cellVisible(cell: ComparisonCell, context: string) {
  return canRender(cell.text, context);
}

/** Production hides a row whose cells are all still placeholders. */
function rowVisible(row: EngagementComparisonRow) {
  return engagementComparison.columns.some(({ key }) =>
    cellVisible(row[key], `${row.aspect} / ${key}`)
  );
}

function Cell({ cell, context }: { cell: ComparisonCell; context: string }) {
  if (!cellVisible(cell, context)) return null;
  if (cell.needsConfirm && isDev) {
    console.warn(`[Engagement_Models] Unconfirmed copy in ${context}: "${cell.text}"`);
  }
  return (
    <>
      {cell.text}
      {cell.needsConfirm && isDev && <span className={styles.confirm}> [confirm]</span>}
    </>
  );
}

export default function EngagementComparisonSection() {
  const { heading, columns, rows } = engagementComparison;
  const visibleRows = rows.filter(rowVisible);
  if (visibleRows.length === 0) return null;

  const isHighlighted = (key: ColumnKey) =>
    columns.some((column) => column.key === key && 'highlighted' in column && column.highlighted);

  return (
    <section className={`${styles.section} ${theme.theme}`} aria-labelledby={HEADING_ID}>
      <ContentWrapper>
        <div className={styles.inner}>
          <SectionHeader
            id={HEADING_ID}
            title={heading.title}
            highlight={heading.highlight}
            description={heading.description}
          />

          <div className={`${table.tableWrapper} ${styles.wrapper}`}>
            <table className={`${table.table} ${styles.table}`} aria-labelledby={HEADING_ID}>
              <thead>
                <tr className={table.theadRow}>
                  <th scope="col" className={`${table.thAlternative} ${styles.aspectCol}`}>
                    <span className={styles.srOnly}>Compare</span>
                  </th>
                  {columns.map((column) => (
                    <th
                      key={column.key}
                      scope="col"
                      className={`${
                        isHighlighted(column.key) ? table.thDifference : table.thProblem
                      } ${styles.modelCol}`}
                    >
                      {column.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visibleRows.map((row) => (
                  <tr key={row.aspect} className={`${table.row} ${styles.row}`}>
                    <th scope="row" className={`${styles.cell} ${styles.aspect}`}>
                      {row.aspect}
                    </th>
                    {columns.map((column) => (
                      <td
                        key={column.key}
                        data-label={column.label}
                        className={`${styles.cell} ${
                          isHighlighted(column.key) ? styles.highlight : styles.plain
                        }`}
                      >
                        <Cell cell={row[column.key]} context={`${row.aspect} / ${column.label}`} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </ContentWrapper>
    </section>
  );
}

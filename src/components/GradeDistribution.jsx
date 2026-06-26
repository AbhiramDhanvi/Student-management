/**
 * GradeDistribution Component
 * Visual bar showing grade distribution across students.
 * Uses: props, conditional rendering, derived data.
 *
 * @param {Object} props
 * @param {Array} props.students - Array of student objects
 */
function GradeDistribution({ students }) {
  if (students.length === 0) return null;

  const total = students.length;
  const excellent = students.filter((s) => s.marks >= 80).length;
  const good = students.filter((s) => s.marks >= 60 && s.marks < 80).length;
  const average = students.filter((s) => s.marks >= 40 && s.marks < 60).length;
  const poor = students.filter((s) => s.marks < 40).length;

  const getPercent = (count) => `${(count / total * 100).toFixed(0)}%`;

  return (
    <div style={{ marginBottom: 'var(--spacing-lg)' }} id="grade-distribution">
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '0.75rem',
        fontWeight: 600,
        fontFamily: 'var(--font-display)',
        color: 'var(--color-text-secondary)',
        marginBottom: '6px',
        textTransform: 'uppercase',
        letterSpacing: '0.06em',
      }}>
        <span>Grade Distribution</span>
        <span>{total} students</span>
      </div>
      <div className="grade-bar">
        {excellent > 0 && (
          <div
            className="grade-bar-segment grade-bar-segment--excellent"
            style={{ width: getPercent(excellent) }}
            title={`Excellent: ${excellent} (${getPercent(excellent)})`}
          />
        )}
        {good > 0 && (
          <div
            className="grade-bar-segment grade-bar-segment--good"
            style={{ width: getPercent(good) }}
            title={`Good: ${good} (${getPercent(good)})`}
          />
        )}
        {average > 0 && (
          <div
            className="grade-bar-segment grade-bar-segment--average"
            style={{ width: getPercent(average) }}
            title={`Average: ${average} (${getPercent(average)})`}
          />
        )}
        {poor > 0 && (
          <div
            className="grade-bar-segment grade-bar-segment--poor"
            style={{ width: getPercent(poor) }}
            title={`Poor: ${poor} (${getPercent(poor)})`}
          />
        )}
      </div>
      <div style={{
        display: 'flex',
        gap: '16px',
        marginTop: '8px',
        flexWrap: 'wrap',
      }}>
        {[
          { label: 'Excellent (80+)', count: excellent, color: 'var(--color-success)' },
          { label: 'Good (60-79)', count: good, color: 'var(--color-secondary)' },
          { label: 'Average (40-59)', count: average, color: 'var(--color-warning)' },
          { label: 'Poor (<40)', count: poor, color: 'var(--color-danger)' },
        ].map(({ label, count, color }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.72rem', fontWeight: 500, color: 'var(--color-text-muted)' }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: color, border: '1.5px solid var(--color-foreground)' }} />
            {label}: {count}
          </div>
        ))}
      </div>
    </div>
  );
}

export default GradeDistribution;

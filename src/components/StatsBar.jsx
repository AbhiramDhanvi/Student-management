/**
 * StatsBar Component
 * Displays aggregate statistics about student records.
 * Uses: props, conditional rendering, derived state.
 *
 * @param {Object} props
 * @param {Array} props.students - Array of student objects
 */
function StatsBar({ students }) {
  const totalStudents = students.length;
  const averageMarks = totalStudents > 0
    ? Math.round(students.reduce((sum, s) => sum + s.marks, 0) / totalStudents)
    : 0;
  const topMark = totalStudents > 0
    ? Math.max(...students.map((s) => s.marks))
    : 0;

  return (
    <div className="stats-bar">
      <div className="stat-card" id="stat-total">
        <div className="stat-icon">👥</div>
        <div className="stat-value">{totalStudents}</div>
        <div className="stat-label">Total Students</div>
      </div>
      <div className="stat-card" id="stat-average">
        <div className="stat-icon">📊</div>
        <div className="stat-value">{averageMarks}</div>
        <div className="stat-label">Avg. Marks</div>
      </div>
      <div className="stat-card" id="stat-top">
        <div className="stat-icon">🏆</div>
        <div className="stat-value">{topMark}</div>
        <div className="stat-label">Top Score</div>
      </div>
    </div>
  );
}

export default StatsBar;

/**
 * StudentTable Component
 * Displays student records in a brutalist table with glassmorphism.
 * Uses: JSX, props, conditional rendering, event handling.
 *
 * @param {Object} props
 * @param {Array} props.students - Array of student objects
 * @param {Function} props.onDeleteRequest - Callback when delete is requested
 */

/** Avatar color palette based on name hash */
const AVATAR_COLORS = [
  '#e87420', '#2563eb', '#8b5cf6', '#10b981',
  '#ef4444', '#f59e0b', '#ec4899', '#06b6d4',
  '#84cc16', '#6366f1',
];

/**
 * Get a deterministic color based on name string
 * @param {string} name
 * @returns {string} hex color
 */
function getAvatarColor(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

/**
 * Get initials from full name
 * @param {string} name
 * @returns {string} initials (max 2 chars)
 */
function getInitials(name) {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

/**
 * Determine marks grade category
 * @param {number} marks
 * @returns {{ label: string, className: string, emoji: string }}
 */
function getGradeInfo(marks) {
  if (marks >= 80) return { label: 'Excellent', className: 'marks-badge--excellent', emoji: '🌟' };
  if (marks >= 60) return { label: 'Good', className: 'marks-badge--good', emoji: '👍' };
  if (marks >= 40) return { label: 'Average', className: 'marks-badge--average', emoji: '📊' };
  return { label: 'Needs Improvement', className: 'marks-badge--poor', emoji: '📈' };
}

function StudentTable({ students, onDeleteRequest }) {
  // Empty State — conditional rendering
  if (students.length === 0) {
    return (
      <div className="students-section">
        <div className="section-header">
          <h2 className="section-title">
            <span>📋</span> Student Records
          </h2>
        </div>
        <div className="table-container">
          <div className="empty-state">
            <div className="empty-state-icon">🎓</div>
            <h3>No Students Yet</h3>
            <p>Start by adding your first student record using the form. Your data will appear here instantly!</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="students-section">
      <div className="section-header">
        <h2 className="section-title">
          <span>📋</span> Student Records
          <span className="student-count-badge" id="student-count">
            {students.length}
          </span>
        </h2>
      </div>

      <div className="table-container">
        <table className="students-table" id="students-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Roll No.</th>
              <th>Student Name</th>
              <th>Marks</th>
              <th>Grade</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => {
              const grade = getGradeInfo(student.marks);
              const avatarColor = getAvatarColor(student.name);
              const initials = getInitials(student.name);

              return (
                <tr key={student.rollNumber} id={`student-row-${student.rollNumber}`}>
                  <td style={{ color: 'var(--color-text-muted)', fontWeight: 600, fontFamily: 'var(--font-display)' }}>
                    {String(index + 1).padStart(2, '0')}
                  </td>
                  <td className="cell-roll">{student.rollNumber}</td>
                  <td className="cell-name">
                    <span
                      className="student-avatar"
                      style={{ background: avatarColor }}
                    >
                      {initials}
                    </span>
                    {student.name}
                  </td>
                  <td>
                    <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}>
                      {student.marks}
                    </strong>
                    <span style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>/100</span>
                  </td>
                  <td>
                    <span className={`marks-badge ${grade.className}`}>
                      {grade.emoji} {grade.label}
                    </span>
                  </td>
                  <td className="cell-actions">
                    <button
                      className="btn btn-danger"
                      onClick={() => onDeleteRequest(student)}
                      id={`delete-btn-${student.rollNumber}`}
                      aria-label={`Delete student ${student.name}`}
                    >
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StudentTable;

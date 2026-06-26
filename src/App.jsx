import { useState, useCallback } from 'react';
import './App.css';

// Components
import Header from './components/Header';
import StudentForm from './components/StudentForm';
import StudentTable from './components/StudentTable';
import StatsBar from './components/StatsBar';
import GradeDistribution from './components/GradeDistribution';
import Toast from './components/Toast';
import ConfirmDialog from './components/ConfirmDialog';

/**
 * App Component — Root of StudentVault
 * Manages all student data state and orchestrates child components.
 * Demonstrates: useState, useCallback, event handling, conditional rendering,
 * component composition, props drilling.
 */
function App() {
  // ── State Management ──
  const [students, setStudents] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // ── Toast Management ──
  let toastIdCounter = 0;

  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now() + (toastIdCounter++);
    setToasts((prev) => [...prev, { id, message, type }]);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // ── Student CRUD Operations ──

  /**
   * Add a new student record
   * @param {Object} student - { rollNumber, name, marks }
   */
  const handleAddStudent = useCallback((student) => {
    setStudents((prev) => [...prev, student]);
    addToast(`🎉 ${student.name} (Roll #${student.rollNumber}) added successfully!`, 'success');
  }, [addToast]);

  /**
   * Request deletion (opens confirm dialog)
   * @param {Object} student - Student to delete
   */
  const handleDeleteRequest = useCallback((student) => {
    setDeleteTarget(student);
  }, []);

  /**
   * Confirm and execute deletion
   */
  const handleConfirmDelete = useCallback(() => {
    if (!deleteTarget) return;

    setStudents((prev) =>
      prev.filter((s) => s.rollNumber !== deleteTarget.rollNumber)
    );
    addToast(`🗑️ ${deleteTarget.name} (Roll #${deleteTarget.rollNumber}) has been removed.`, 'error');
    setDeleteTarget(null);
  }, [deleteTarget, addToast]);

  /**
   * Cancel deletion
   */
  const handleCancelDelete = useCallback(() => {
    setDeleteTarget(null);
  }, []);

  // ── Derived Data ──
  const existingRollNumbers = students.map((s) => s.rollNumber);

  return (
    <div className="app" id="app">
      {/* ── Toasts ── */}
      <Toast toasts={toasts} onRemoveToast={removeToast} />

      {/* ── Confirm Dialog ── */}
      <ConfirmDialog
        isOpen={deleteTarget !== null}
        title="Delete Student Record?"
        message={
          deleteTarget
            ? `Are you sure you want to remove "${deleteTarget.name}" (Roll #${deleteTarget.rollNumber})? This action cannot be undone.`
            : ''
        }
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />

      {/* ── Header ── */}
      <Header studentCount={students.length} />

      {/* ── Hero Section ── */}
      <section className="hero" id="hero-section">
        <div className="hero-eyebrow">
          <span>⚡</span> React Powered · Brutalism × Glassmorphism
        </div>
        <h1>
          Manage Students with{' '}
          <span className="highlight">Intelligent Precision</span>
        </h1>
        <p className="hero-subtitle">
          Add, view, and manage student records seamlessly. Built with React components,
          hooks, and modern design principles for an exceptional experience.
        </p>
      </section>

      {/* ── Stats ── */}
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 var(--spacing-xl)' }}>
        <StatsBar students={students} />
        <GradeDistribution students={students} />
      </div>

      {/* ── Main Content ── */}
      <main className="main-content" id="main-content">
        {/* Left: Form */}
        <StudentForm
          onAddStudent={handleAddStudent}
          existingRollNumbers={existingRollNumbers}
        />

        {/* Right: Table */}
        <StudentTable
          students={students}
          onDeleteRequest={handleDeleteRequest}
        />
      </main>

      {/* ── Footer ── */}
      <footer className="footer" id="app-footer">
        <p>
          Built with <span className="heart">♥</span> using React · StudentVault © 2026
        </p>
      </footer>
    </div>
  );
}

export default App;

/**
 * ConfirmDialog Component
 * Modal confirmation dialog for destructive actions.
 * Uses: props, conditional rendering, event handling.
 *
 * @param {Object} props
 * @param {boolean} props.isOpen - Whether dialog is visible
 * @param {string} props.title - Dialog title
 * @param {string} props.message - Dialog message
 * @param {Function} props.onConfirm - Callback on confirm
 * @param {Function} props.onCancel - Callback on cancel
 */
function ConfirmDialog({ isOpen, title, message, onConfirm, onCancel }) {
  if (!isOpen) return null;

  // Prevent background scroll when dialog is open
  document.body.style.overflow = 'hidden';

  const handleConfirm = () => {
    document.body.style.overflow = '';
    onConfirm();
  };

  const handleCancel = () => {
    document.body.style.overflow = '';
    onCancel();
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      handleCancel();
    }
  };

  return (
    <div className="dialog-overlay" onClick={handleOverlayClick} id="confirm-dialog">
      <div className="dialog" role="alertdialog" aria-labelledby="dialog-title" aria-describedby="dialog-message">
        <div className="dialog-icon">⚠️</div>
        <h3 id="dialog-title">{title}</h3>
        <p id="dialog-message">{message}</p>
        <div className="dialog-actions">
          <button
            className="btn btn-ghost"
            onClick={handleCancel}
            id="dialog-cancel-btn"
          >
            Cancel
          </button>
          <button
            className="btn btn-danger"
            onClick={handleConfirm}
            id="dialog-confirm-btn"
            style={{ padding: '12px 24px', fontSize: '0.88rem' }}
          >
            🗑️ Yes, Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;

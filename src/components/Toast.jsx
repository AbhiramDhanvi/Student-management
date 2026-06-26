import { useEffect } from 'react';

/**
 * Toast Component
 * Shows auto-dismissing notification toasts.
 * Uses: props, useEffect (cleanup), conditional rendering.
 *
 * @param {Object} props
 * @param {Array} props.toasts - Array of toast objects { id, message, type }
 * @param {Function} props.onRemoveToast - Callback to remove a toast by id
 */
function Toast({ toasts, onRemoveToast }) {
  // Auto-dismiss toasts after 3 seconds
  useEffect(() => {
    if (toasts.length === 0) return;

    const timers = toasts.map((toast) =>
      setTimeout(() => {
        onRemoveToast(toast.id);
      }, 3000)
    );

    // Cleanup timers on unmount or re-render
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, [toasts, onRemoveToast]);

  if (toasts.length === 0) return null;

  const getIcon = (type) => {
    switch (type) {
      case 'success': return '✅';
      case 'error': return '❌';
      case 'info': return 'ℹ️';
      default: return '📢';
    }
  };

  return (
    <div className="toast-container" id="toast-container">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`toast toast--${toast.type}`}
          role="alert"
          id={`toast-${toast.id}`}
        >
          <span>{getIcon(toast.type)}</span>
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
}

export default Toast;

import { useState } from 'react';

/**
 * StudentForm Component
 * Handles student data input with validation.
 * Uses: useState, event handling, form handling, conditional rendering, basic validation.
 *
 * @param {Object} props
 * @param {Function} props.onAddStudent - Callback to add a student
 * @param {string[]} props.existingRollNumbers - List of existing roll numbers to prevent duplicates
 */
function StudentForm({ onAddStudent, existingRollNumbers }) {
  const [formData, setFormData] = useState({
    rollNumber: '',
    name: '',
    marks: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Validate all form fields
   * @returns {Object} errors object
   */
  const validateForm = () => {
    const newErrors = {};

    // Roll Number validation
    if (!formData.rollNumber.trim()) {
      newErrors.rollNumber = 'Roll number is required';
    } else if (!/^\d+$/.test(formData.rollNumber.trim())) {
      newErrors.rollNumber = 'Roll number must be numeric';
    } else if (existingRollNumbers.includes(formData.rollNumber.trim())) {
      newErrors.rollNumber = 'This roll number already exists';
    }

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Student name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    } else if (!/^[a-zA-Z\s]+$/.test(formData.name.trim())) {
      newErrors.name = 'Name should contain only letters';
    }

    // Marks validation
    if (!formData.marks.toString().trim()) {
      newErrors.marks = 'Marks are required';
    } else {
      const marksNum = Number(formData.marks);
      if (isNaN(marksNum)) {
        newErrors.marks = 'Marks must be a number';
      } else if (marksNum < 0 || marksNum > 100) {
        newErrors.marks = 'Marks must be between 0 and 100';
      }
    }

    return newErrors;
  };

  /**
   * Handle input changes with real-time error clearing
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear specific field error on change
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  /**
   * Handle form submission
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    // Simulate brief processing delay for UX
    setTimeout(() => {
      onAddStudent({
        rollNumber: formData.rollNumber.trim(),
        name: formData.name.trim(),
        marks: Number(formData.marks),
      });

      // Reset form
      setFormData({ rollNumber: '', name: '', marks: '' });
      setErrors({});
      setIsSubmitting(false);
    }, 300);
  };

  return (
    <div className="form-card">
      <div className="form-card-header">
        <h2>
          <span role="img" aria-label="Add Student">📝</span>
          Add Student
        </h2>
        <p>Fill in the details to register a new student record.</p>
      </div>

      <form onSubmit={handleSubmit} noValidate id="student-form">
        {/* Roll Number Field */}
        <div className="form-group">
          <label className="form-label" htmlFor="rollNumber">
            Roll Number
          </label>
          <div className="form-input-wrapper">
            <input
              type="text"
              id="rollNumber"
              name="rollNumber"
              className={`form-input ${errors.rollNumber ? 'form-input--error' : ''}`}
              placeholder="e.g. 101"
              value={formData.rollNumber}
              onChange={handleChange}
              autoComplete="off"
              maxLength={10}
            />
          </div>
          {errors.rollNumber && (
            <div className="form-error">
              <span>⚠️</span> {errors.rollNumber}
            </div>
          )}
        </div>

        {/* Name Field */}
        <div className="form-group">
          <label className="form-label" htmlFor="studentName">
            Student Name
          </label>
          <div className="form-input-wrapper">
            <input
              type="text"
              id="studentName"
              name="name"
              className={`form-input ${errors.name ? 'form-input--error' : ''}`}
              placeholder="e.g. Aarav Sharma"
              value={formData.name}
              onChange={handleChange}
              autoComplete="off"
              maxLength={50}
            />
          </div>
          {errors.name && (
            <div className="form-error">
              <span>⚠️</span> {errors.name}
            </div>
          )}
        </div>

        {/* Marks Field */}
        <div className="form-group">
          <label className="form-label" htmlFor="marks">
            Marks (0-100)
          </label>
          <div className="form-input-wrapper">
            <input
              type="number"
              id="marks"
              name="marks"
              className={`form-input ${errors.marks ? 'form-input--error' : ''}`}
              placeholder="e.g. 85"
              value={formData.marks}
              onChange={handleChange}
              min="0"
              max="100"
            />
          </div>
          {errors.marks && (
            <div className="form-error">
              <span>⚠️</span> {errors.marks}
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isSubmitting}
          id="submit-btn"
        >
          {isSubmitting ? (
            <>⏳ Adding...</>
          ) : (
            <>
              <span>➕</span> Add Student Record
              <span style={{ marginLeft: 'auto' }}>→</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}

export default StudentForm;

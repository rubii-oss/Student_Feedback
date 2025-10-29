import React, { useState } from 'react';


const FeedbackForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    studentName: '',
    courseCode: '',
    comments: '',
    rating: 5
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.studentName.trim()) {
      newErrors.studentName = 'Student name is required';
    }
    
    if (!formData.courseCode.trim()) {
      newErrors.courseCode = 'Course code is required';
    }
    
    if (!formData.comments.trim()) {
      newErrors.comments = 'Comments are required';
    } else if (formData.comments.trim().length < 10) {
      newErrors.comments = 'Comments must be at least 10 characters long';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
      setFormData({
        studentName: '',
        courseCode: '',
        comments: '',
        rating: 5
      });
    }
  };

  return (
    <card className="form-card">
      <div className="card-content">
        <h2>Submit Your Feedback</h2>
        <form className="feedback-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="studentName">Student Name *</label>
            <input
              type="text"
              id="studentName"
              name="studentName"
              value={formData.studentName}
              onChange={handleChange}
              className={errors.studentName ? 'error' : ''}
              placeholder="Enter your full name"
            />
            {errors.studentName && <span className="error-message">{errors.studentName}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="courseCode">Course Code *</label>
            <input
              type="text"
              id="courseCode"
              name="courseCode"
              value={formData.courseCode}
              onChange={handleChange}
              className={errors.courseCode ? 'error' : ''}
              placeholder="e.g., BIWA2110"
            />
            {errors.courseCode && <span className="error-message">{errors.courseCode}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="rating">Rating (1-5) *</label>
            <div className="rating-container">
              {[1, 2, 3, 4, 5].map((star) => (
                <label key={star} className="star-label">
                  <input
                    type="radio"
                    name="rating"
                    value={star}
                    checked={parseInt(formData.rating) === star}
                    onChange={handleChange}
                  />
                  <span className={`star ${parseInt(formData.rating) === star ? 'active' : ''}`}>
                    {star} ⭐
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="comments">Comments *</label>
            <textarea
              id="comments"
              name="comments"
              value={formData.comments}
              onChange={handleChange}
              rows="5"
              className={errors.comments ? 'error' : ''}
              placeholder="Share your detailed feedback about the course..."
            ></textarea>
            {errors.comments && <span className="error-message">{errors.comments}</span>}
          </div>

          <button type="submit" className="submit-btn">
            Submit Feedback
          </button>
        </form>
      </div>
    </card>
  );
};

export default FeedbackForm;
import React from 'react';


const FeedbackList = ({ feedback, onDelete }) => {
  if (feedback.length === 0) {
    return (
      <card className="empty-card">
        <div className="card-content">
          <h2>All Feedback</h2>
          <div className="no-feedback">
            <p>No feedback submitted yet. Be the first to share your thoughts!</p>
          </div>
        </div>
      </card>
    );
  }

  return (
    <div className="feedback-list">
      <card className="list-header-card">
        <div className="card-content">
          <h2>All Feedback ({feedback.length})</h2>
        </div>
      </card>
      
      <div className="feedback-grid">
        {feedback.map((item) => (
          <card key={item.id} className="feedback-item-card">
            <div className="card-content">
              <div className="feedback-header">
                <h3>{item.courseCode}</h3>
                <div className="rating-display">
                  {'⭐'.repeat(item.rating)}
                  <span className="rating-number">({item.rating}/5)</span>
                </div>
              </div>
              <div className="feedback-body">
                <p className="comments">{item.comments}</p>
              </div>
              <div className="feedback-footer">
                <span className="student-name">By: {item.studentName}</span>
                <span className="feedback-date">
                  {new Date(item.createdAt).toLocaleDateString()}
                </span>
                <button 
                  className="delete-btn"
                  onClick={() => onDelete(item.id)}
                  title="Delete this feedback"
                >
                  Delete
                </button>
              </div>
            </div>
          </card>
        ))}
      </div>
    </div>
  );
};

export default FeedbackList;
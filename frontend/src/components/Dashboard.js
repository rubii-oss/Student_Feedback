import React from 'react';


const Dashboard = ({ feedback }) => {
  const totalFeedback = feedback.length;
  const averageRating = totalFeedback > 0 
    ? (feedback.reduce((sum, item) => sum + item.rating, 0) / totalFeedback).toFixed(1)
    : 0;

  const ratingDistribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  feedback.forEach(item => {
    ratingDistribution[item.rating]++;
  });

  const courseCounts = {};
  feedback.forEach(item => {
    courseCounts[item.courseCode] = (courseCounts[item.courseCode] || 0) + 1;
  });

  const popularCourses = Object.entries(courseCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <div className="dashboard">
      <card className="dashboard-header-card">
        <div className="card-content">
          <h2>Feedback Dashboard</h2>
        </div>
      </card>
      
      <div className="stats-grid">
        <card className="stat-card primary">
          <div className="card-content">
            <h3>Total Feedback</h3>
            <div className="stat-number">{totalFeedback}</div>
          </div>
        </card>
        
        <card className="stat-card success">
          <div className="card-content">
            <h3>Average Rating</h3>
            <div className="stat-number">{averageRating}/5</div>
          </div>
        </card>
        
        <card className="stat-card info">
          <div className="card-content">
            <h3>Courses Rated</h3>
            <div className="stat-number">{Object.keys(courseCounts).length}</div>
          </div>
        </card>
      </div>

      {totalFeedback > 0 && (
        <>
          <div className="charts-grid">
            <card className="chart-card">
              <div className="card-content">
                <h3>Rating Distribution</h3>
                <div className="rating-bars">
                  {[5, 4, 3, 2, 1].map(rating => (
                    <div key={rating} className="rating-bar">
                      <span className="rating-label">{rating} ⭐</span>
                      <div className="bar-container">
                        <div 
                          className="bar-fill"
                          style={{
                            width: `${totalFeedback > 0 ? (ratingDistribution[rating] / totalFeedback) * 100 : 0}%`
                          }}
                        ></div>
                      </div>
                      <span className="rating-count">({ratingDistribution[rating]})</span>
                    </div>
                  ))}
                </div>
              </div>
            </card>

            <card className="chart-card">
              <div className="card-content">
                <h3>Popular Courses</h3>
                <div className="course-list">
                  {popularCourses.map(([course, count]) => (
                    <div key={course} className="course-item">
                      <span className="course-name">{course}</span>
                      <span className="course-count">{count} feedback</span>
                    </div>
                  ))}
                </div>
              </div>
            </card>
          </div>

          <card className="recent-feedback-card">
            <div className="card-content">
              <h3>Recent Feedback</h3>
              <div className="recent-list">
                {feedback.slice(0, 3).map(item => (
                  <card key={item.id} className="recent-item-card">
                    <div className="card-content">
                      <div className="recent-header">
                        <strong>{item.courseCode}</strong>
                        <span className="recent-rating">{'⭐'.repeat(item.rating)}</span>
                      </div>
                      <p className="recent-comment">{item.comments.substring(0, 100)}...</p>
                      <span className="recent-student">By {item.studentName}</span>
                    </div>
                  </card>
                ))}
              </div>
            </div>
          </card>
        </>
      )}

      {totalFeedback === 0 && (
        <card className="empty-dashboard-card">
          <div className="card-content">
            <p>No feedback data available yet. Submit some feedback to see analytics!</p>
          </div>
        </card>
      )}
    </div>
  );
};

export default Dashboard;
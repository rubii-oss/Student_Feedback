import React, { useState, useEffect } from 'react';
import axios from 'axios';
import FeedbackForm from './components/FeedbackForm';
import FeedbackList from './components/FeedbackList';
import Dashboard from './components/Dashboard';
import './App.css';

const API_BASE = 'http://localhost:5000/api';

function App() {
  const [feedback, setFeedback] = useState([]);
  const [activeTab, setActiveTab] = useState('dashboard');

  const fetchFeedback = async () => {
    try {
      const response = await axios.get(`${API_BASE}/feedback`);
      setFeedback(response.data);
    } catch (error) {
      console.error('Error fetching feedback:', error);
    }
  };

  useEffect(() => {
    fetchFeedback();
  }, []);

  const handleSubmitFeedback = async (formData) => {
    try {
      await axios.post(`${API_BASE}/feedback`, formData);
      fetchFeedback();
      setActiveTab('view');
      alert('Feedback submitted successfully!');
    } catch (error) {
      console.error('Error submitting feedback:', error);
      alert('Error submitting feedback. Please try again.');
    }
  };

  const handleDeleteFeedback = async (id) => {
    if (window.confirm('Are you sure you want to delete this feedback?')) {
      try {
        await axios.delete(`${API_BASE}/feedback/${id}`);
        fetchFeedback();
        alert('Feedback deleted successfully!');
      } catch (error) {
        console.error('Error deleting feedback:', error);
        alert('Error deleting feedback. Please try again.');
      }
    }
  };

  return (
    <div className="app">
      {/* Header Card */}
      <card className="header-card">
        <div className="card-content">
          <h1>Student Feedback Portal</h1>
          <p>Share your learning experience with us</p>
        </div>
      </card>

      {/* Navigation Card */}
      <card className="nav-card">
        <div className="card-content">
          <button 
            className={activeTab === 'dashboard' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setActiveTab('dashboard')}
          >
             Dashboard
          </button>
          <button 
            className={activeTab === 'submit' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setActiveTab('submit')}
          >
            Submit Feedback
          </button>
          <button 
            className={activeTab === 'view' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setActiveTab('view')}
          >
             View Feedback
          </button>
        </div>
      </card>

      {/* Main Content Card */}
      <card className="main-card">
        <div className="card-content">
          {activeTab === 'dashboard' && (
            <Dashboard feedback={feedback} />
          )}
          {activeTab === 'submit' && (
            <FeedbackForm onSubmit={handleSubmitFeedback} />
          )}
          {activeTab === 'view' && (
            <FeedbackList 
              feedback={feedback} 
              onDelete={handleDeleteFeedback} 
            />
          )}
        </div>
      </card>

      {/* Footer Card */}
      <card className="footer-card">
        <div className="card-content">
          <div className="footer-section">
            <p>&copy; 2024 Student Feedback System </p>
          </div>
        </div>
      </card>
    </div>
  );
}

export default App;
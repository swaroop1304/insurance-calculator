import React, { useState } from 'react';
import './App.css';
import { geminiService } from './services/geminiService';

// Function to format Indian currency
const formatIndianCurrency = (amount) => {
  if (amount >= 100000) {
    const lakhs = amount / 100000;
    return `${lakhs.toFixed(1)}L`;
  } else if (amount >= 1000) {
    const thousands = amount / 1000;
    return `${thousands.toFixed(0)}K`;
  }
  return amount.toLocaleString('en-IN');
};

function App() {
  const [formData, setFormData] = useState({
    disease: '',
    moderate: 'Low',
    riskscore: '',
    employeeBenefit: ''
  });
  const [reward, setReward] = useState(null);
  const [loading, setLoading] = useState(false);
  const [aiInsights, setAiInsights] = useState(null);
  const [error, setError] = useState(null);
  const [insuranceClaims, setInsuranceClaims] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setReward(null);
    setAiInsights(null);
    setInsuranceClaims(null);

    try {
      // Calculate static rewards (no AI)
      const staticRewards = geminiService.calculateStaticRewards(parseInt(formData.riskscore));
      
      // Calculate insurance claims
      const claims = geminiService.calculateInsuranceClaims(formData);
      
      // Get AI health recommendations only
      const healthRecommendations = await geminiService.generateHealthRecommendations(formData);

      // Format the reward message with static data
      const rewardMessage = `
        🎉 ${staticRewards.tier} Tier Rewards!
        
        Points Earned: ${staticRewards.points}
        
        Benefits:
        ${staticRewards.benefits.map(benefit => `• ${benefit}`).join('\n')}
        
        Next Milestone: ${staticRewards.nextMilestone}
      `;

      setReward(rewardMessage);
      setInsuranceClaims(claims);
      setAiInsights({
        recommendations: healthRecommendations
      });
    } catch (err) {
      setError(err.message);
      // Fallback to basic calculation
    const score = parseInt(formData.riskscore);
      let fallbackMessage = '';
    if (score <= 30) {
        fallbackMessage = 'High rewards: 100 points, full preventive care coverage';
    } else if (score <= 60) {
        fallbackMessage = 'Moderate rewards: 50 points, partial coverage';
    } else {
        fallbackMessage = 'Low rewards: 20 points, basic incentives';
      }
      setReward(fallbackMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <div className="main-container">
      <header className="App-header">
        <h1>Preventive Care Rewards Calculator</h1>
          <p>Calculate your personalized wellness rewards based on your health profile</p>
          
          <form onSubmit={handleSubmit} className="form-container">
            <div className="form-group">
              <label htmlFor="disease">Health Condition</label>
            <input
              type="text"
                id="disease"
              name="disease"
              value={formData.disease}
              onChange={handleChange}
                placeholder="Enter your health condition"
              required
            />
          </div>
            
            <div className="form-group">
              <label htmlFor="moderate">Risk Level</label>
            <select
                id="moderate"
              name="moderate"
              value={formData.moderate}
              onChange={handleChange}
            >
                <option value="Low">Low Risk</option>
                <option value="Moderate">Moderate Risk</option>
                <option value="High">High Risk</option>
            </select>
          </div>
            
            <div className="form-group">
              <label htmlFor="riskscore">Risk Score (0-100)</label>
            <input
              type="number"
                id="riskscore"
              name="riskscore"
              value={formData.riskscore}
              onChange={handleChange}
                placeholder="Enter your risk score"
                min="0"
                max="100"
              required
            />
          </div>
            
            <div className="form-group">
              <label htmlFor="employeeBenefit">Employee Benefit Program</label>
            <input
              type="text"
                id="employeeBenefit"
              name="employeeBenefit"
              value={formData.employeeBenefit}
              onChange={handleChange}
                placeholder="Enter your benefit program"
              required
            />
          </div>
            
            <button type="submit" className="submit-button" disabled={loading}>
              {loading ? (
                <>
                  <span className="loading-spinner"></span>
                  Getting AI recommendations...
                </>
              ) : (
                'Calculate My Rewards'
              )}
            </button>
        </form>
          
          {error && (
            <div className="error-display">
              <h3>⚠️ Error</h3>
              <p>{error}</p>
              <p>Using fallback calculation...</p>
            </div>
          )}
          
        {reward && (
          <div className="reward-display">
              <h2>
                <span className="reward-icon">🎉</span>
                Your Rewards
              </h2>
              <div className="reward-content">
                <pre>{reward}</pre>
              </div>
            </div>
          )}

          {insuranceClaims && (
            <div className="insurance-claims">
              <div className="claims-header">
                <h2>
                  <span className="claims-icon">💰</span>
                  Insurance Claims Available
                </h2>
                <div className="risk-badge">
                  <span className="risk-level">{insuranceClaims.riskLevel} Risk</span>
                  <span className="risk-score">Score: {insuranceClaims.riskScore}/100</span>
                </div>
              </div>
              
              <div className="claims-grid">
                <div className="claim-card primary">
                  <div className="claim-icon">🏥</div>
                  <div className="claim-info">
                    <h3>Maximum Claim</h3>
                    <div className="claim-amount">₹{formatIndianCurrency(insuranceClaims.maxClaim)}</div>
                    <p>Total coverage limit</p>
                  </div>
                </div>
                
                <div className="claim-card">
                  <div className="claim-icon">🩺</div>
                  <div className="claim-info">
                    <h3>Preventive Care</h3>
                    <div className="claim-amount">₹{formatIndianCurrency(insuranceClaims.preventiveCare)}</div>
                    <p>Annual checkups & screenings</p>
                  </div>
                </div>
                
                <div className="claim-card">
                  <div className="claim-icon">🚨</div>
                  <div className="claim-info">
                    <h3>Emergency Care</h3>
                    <div className="claim-amount">₹{formatIndianCurrency(insuranceClaims.emergency)}</div>
                    <p>Urgent medical situations</p>
                  </div>
                </div>
                
                <div className="claim-card">
                  <div className="claim-icon">👨‍⚕️</div>
                  <div className="claim-info">
                    <h3>Specialist Care</h3>
                    <div className="claim-amount">₹{formatIndianCurrency(insuranceClaims.specialist)}</div>
                    <p>Specialized treatments</p>
                  </div>
                </div>
              </div>
              
              <div className="claims-summary">
                <div className="summary-item">
                  <span className="summary-label">Coverage Percentage:</span>
                  <span className="summary-value">{insuranceClaims.claimPercentage}%</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Next Review:</span>
                  <span className="summary-value">{insuranceClaims.nextReviewDate}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Benefit Program:</span>
                  <span className="summary-value">{insuranceClaims.benefitProgram}</span>
                </div>
              </div>
          </div>
        )}
      </header>

        {/* AI Recommendations Sidebar */}
        <div className="ai-sidebar">
          {aiInsights ? (
            <div className="ai-insights">
              <div className="ai-header">
                <div className="ai-avatar">
                  <span className="ai-icon">🤖</span>
                </div>
                <div className="ai-title">
                  <h3>AI Health Assistant</h3>
                  <p>Personalized recommendations</p>
                </div>
              </div>
              <div className="insights-content">
                <div className="recommendation-card">
                  <h4>📋 Health Recommendations</h4>
                  <p>{aiInsights.recommendations}</p>
                </div>
                <div className="health-tips">
                  <h4>💡 Quick Tips</h4>
                  <ul>
                    <li>Stay hydrated throughout the day</li>
                    <li>Get 7-8 hours of quality sleep</li>
                    <li>Take regular breaks from screens</li>
                    <li>Practice deep breathing exercises</li>
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div className="sidebar-placeholder">
              <div className="placeholder-content">
                <div className="placeholder-icon">🏥</div>
                <h3>Health Insights</h3>
                <p>Fill out the form and submit to get personalized AI health recommendations based on your specific condition and risk level.</p>
                <div className="feature-list">
                  <div className="feature-item">
                    <span className="feature-icon">🎯</span>
                    <span>Disease-specific advice</span>
                  </div>
                  <div className="feature-item">
                    <span className="feature-icon">📊</span>
                    <span>Risk level analysis</span>
                  </div>
                  <div className="feature-item">
                    <span className="feature-icon">💊</span>
                    <span>Preventive care tips</span>
                  </div>
                  <div className="feature-item">
                    <span className="feature-icon">🏃‍♂️</span>
                    <span>Lifestyle recommendations</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;

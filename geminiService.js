import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini AI
const API_KEY = process.env.REACT_APP_GEMINI_API_KEY || 'AIzaSyDZ8VZYjRc132TRfneWl07hAsOFSlSrjWA';
const genAI = new GoogleGenerativeAI(API_KEY);

export const geminiService = {
  // Generate personalized health recommendations based on disease and risk level
  async generateHealthRecommendations(formData) {
    try {
      console.log('API Key:', API_KEY ? 'Present' : 'Missing');
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      
      const prompt = `As a healthcare AI specialist, provide specific health recommendations for someone with:
        - Disease/Condition: ${formData.disease}
        - Risk Level: ${formData.moderate}
        - Risk Score: ${formData.riskscore}/100
        
        Focus specifically on:
        1. Disease-specific management strategies for ${formData.disease}
        2. Risk level appropriate interventions for ${formData.moderate} risk
        3. Preventive measures tailored to their condition
        4. Lifestyle modifications specific to their health profile
        
        Provide 4-5 actionable, specific recommendations. Be concise and practical.`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Gemini API Error:', error);
      console.error('Error details:', error.message);
      
      // Return disease and risk-specific fallback recommendations
      return this.getFallbackRecommendations(formData.disease, formData.moderate, formData.riskscore);
    }
  },

  // Fallback recommendations based on disease and risk level
  getFallbackRecommendations(disease, riskLevel, riskScore) {
    const diseaseLower = disease.toLowerCase();
    const riskLower = riskLevel.toLowerCase();
    
    let recommendations = [];
    
    // Disease-specific recommendations
    if (diseaseLower.includes('diabetes')) {
      recommendations.push('Monitor blood glucose levels regularly');
      recommendations.push('Follow a diabetic-friendly meal plan');
      recommendations.push('Engage in regular physical activity');
    } else if (diseaseLower.includes('hypertension') || diseaseLower.includes('blood pressure')) {
      recommendations.push('Monitor blood pressure daily');
      recommendations.push('Reduce sodium intake');
      recommendations.push('Practice stress management techniques');
    } else if (diseaseLower.includes('heart') || diseaseLower.includes('cardiac')) {
      recommendations.push('Follow a heart-healthy diet');
      recommendations.push('Engage in moderate cardiovascular exercise');
      recommendations.push('Avoid smoking and limit alcohol');
    } else {
      recommendations.push('Schedule regular check-ups with your healthcare provider');
      recommendations.push('Maintain a balanced diet and regular exercise');
    }
    
    // Risk level specific recommendations
    if (riskLower === 'high') {
      recommendations.push('Consider more frequent medical monitoring');
      recommendations.push('Work closely with healthcare team for management');
    } else if (riskLower === 'moderate') {
      recommendations.push('Maintain consistent preventive care schedule');
      recommendations.push('Focus on lifestyle modifications');
    } else {
      recommendations.push('Continue current healthy habits');
      recommendations.push('Stay proactive with preventive care');
    }
    
    return recommendations.join('\n• ');
  },

  // Generate wellness insights
  async generateWellnessInsights(riskScore, condition) {
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-pro" });
      
      const prompt = `
        Based on a risk score of ${riskScore}/100 and health condition "${condition}", provide:
        1. Risk assessment explanation
        2. Key health metrics to monitor
        3. Lifestyle recommendations
        4. Preventive screening suggestions
        5. Wellness program benefits they're eligible for
        
        Keep it concise and actionable for an employee wellness platform.
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Error generating wellness insights:', error);
      throw new Error('Failed to generate wellness insights.');
    }
  },

  // Calculate static rewards (no AI)
  calculateStaticRewards(riskScore) {
    return this.getFallbackRewards(riskScore);
  },

  // Calculate insurance claim amounts
  calculateInsuranceClaims(formData) {
    const riskScore = parseInt(formData.riskscore);
    const riskLevel = formData.moderate.toLowerCase();
    
    // Base claim amounts by risk level (in Indian Rupees)
    const baseClaims = {
      low: {
        maxClaim: 100000,      // 1 Lakh
        preventiveCare: 30000, // 30K
        emergency: 50000,      // 50K
        specialist: 20000      // 20K
      },
      moderate: {
        maxClaim: 150000,      // 1.5 Lakh
        preventiveCare: 40000, // 40K
        emergency: 70000,      // 70K
        specialist: 40000      // 40K
      },
      high: {
        maxClaim: 200000,      // 2 Lakh
        preventiveCare: 50000, // 50K
        emergency: 100000,     // 1 Lakh
        specialist: 50000      // 50K
      }
    };

    const claims = baseClaims[riskLevel] || baseClaims.moderate;
    
    // Adjust based on risk score
    const scoreMultiplier = Math.max(0.5, 1 - (riskScore / 200));
    const adjustedClaims = {
      maxClaim: Math.round(claims.maxClaim * scoreMultiplier),
      preventiveCare: Math.round(claims.preventiveCare * scoreMultiplier),
      emergency: Math.round(claims.emergency * scoreMultiplier),
      specialist: Math.round(claims.specialist * scoreMultiplier)
    };

    return {
      ...adjustedClaims,
      riskLevel: formData.moderate,
      riskScore: riskScore,
      disease: formData.disease,
      benefitProgram: formData.employeeBenefit,
      claimPercentage: Math.round((1 - scoreMultiplier) * 100),
      nextReviewDate: this.getNextReviewDate()
    };
  },

  getNextReviewDate() {
    const date = new Date();
    date.setMonth(date.getMonth() + 6);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  },

  // Fallback methods for when API fails
  calculateFallbackPoints(riskScore) {
    if (riskScore <= 30) return 100;
    if (riskScore <= 60) return 50;
    return 20;
  },

  getFallbackBenefits(riskScore) {
    if (riskScore <= 30) {
      return ["Full preventive care coverage", "Gym membership", "Nutrition counseling"];
    } else if (riskScore <= 60) {
      return ["Partial preventive care", "Health coaching", "Wellness app access"];
    } else {
      return ["Basic health screening", "Telehealth access", "Health education"];
    }
  },

  getTier(riskScore) {
    if (riskScore <= 30) return "Platinum";
    if (riskScore <= 60) return "Gold";
    return "Silver";
  },

  getFallbackRewards(riskScore) {
    return {
      points: this.calculateFallbackPoints(riskScore),
      benefits: this.getFallbackBenefits(riskScore),
      tier: this.getTier(riskScore),
      recommendations: ["Schedule annual checkup", "Maintain healthy diet", "Regular exercise"],
      nextMilestone: "Complete health assessment"
    };
  }
};

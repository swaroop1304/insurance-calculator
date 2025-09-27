import React, { useState } from 'react';

// Integration Example for Another React App
const InsuranceCalculatorIntegration = () => {
  const [isOpen, setIsOpen] = useState(false);

  const openCalculator = () => {
    setIsOpen(true);
  };

  const closeCalculator = () => {
    setIsOpen(false);
  };

  return (
    <div>
      {/* Button to open the calculator */}
      <button 
        onClick={openCalculator}
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          border: 'none',
          padding: '16px 32px',
          borderRadius: '12px',
          fontSize: '1.1rem',
          fontWeight: '600',
          cursor: 'pointer',
          boxShadow: '0 8px 20px rgba(102, 126, 234, 0.3)',
          transition: 'all 0.3s ease'
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-2px)';
          e.target.style.boxShadow = '0 12px 28px rgba(102, 126, 234, 0.4)';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 8px 20px rgba(102, 126, 234, 0.3)';
        }}
      >
        🏥 Open Insurance Calculator
      </button>

      {/* Modal/Overlay for the calculator */}
      {isOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div style={{
            position: 'relative',
            width: '100%',
            maxWidth: '1200px',
            maxHeight: '90vh',
            backgroundColor: 'white',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)'
          }}>
            {/* Close button */}
            <button
              onClick={closeCalculator}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: 'rgba(0, 0, 0, 0.1)',
                border: 'none',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                fontSize: '1.5rem',
                cursor: 'pointer',
                zIndex: 1001,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              ×
            </button>

            {/* Embedded calculator iframe */}
            <iframe
              src="/insurance-calculator" // Path to your deployed calculator
              width="100%"
              height="90vh"
              frameBorder="0"
              style={{
                border: 'none',
                borderRadius: '20px'
              }}
              title="Insurance Calculator"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default InsuranceCalculatorIntegration;

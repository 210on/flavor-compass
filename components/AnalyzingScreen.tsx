import React from 'react';
import { Coffee } from 'lucide-react';

interface AnalyzingScreenProps {
  text: string;
}

const AnalyzingScreen: React.FC<AnalyzingScreenProps> = ({ text }) => {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#fafafa',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        position: 'relative',
        marginBottom: '40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {/* Decorative rotating ring */}
        <div style={{
          position: 'absolute',
          width: '80px',
          height: '80px',
          border: '2px solid #efebe9',
          borderTopColor: '#3e2723',
          borderRadius: '50%',
          animation: 'spin 1.5s linear infinite'
        }} />
        <Coffee
          size={32}
          color="#3e2723"
          style={{
            animation: 'pulse 2s ease-in-out infinite'
          }}
        />
      </div>
      
      <p style={{
        fontSize: '18px',
        color: '#5d4037',
        fontWeight: '500',
        letterSpacing: '0.05em',
        textAlign: 'center',
        transition: 'all 0.3s ease'
      }}>
        {text}
      </p>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(0.95); }
        }
      `}</style>
    </div>
  );
};

export default AnalyzingScreen;
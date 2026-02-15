import React from 'react';
import { Question } from '../data';

interface QuestionScreenProps {
  question: Question;
  currentNumber: number;
  totalNumber: number;
  onAnswer: (choice: string) => void;
}

const QuestionScreen: React.FC<QuestionScreenProps> = ({ question, currentNumber, totalNumber, onAnswer }) => {
  const progress = ((currentNumber + 1) / totalNumber) * 100;

  return (
    <div style={{
      // Fix: Removed duplicate height property. Using 100dvh for modern viewport handling.
      height: '100dvh',
      background: '#fafafa',
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between'
    }}>
      <div style={{ width: '100%', maxWidth: '500px', margin: '0 auto' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: '8px',
          fontSize: '11px',
          fontWeight: '800',
          color: '#8d6e63'
        }}>
          <span>STEP {currentNumber + 1}</span>
          <span>{currentNumber + 1} / {totalNumber}</span>
        </div>
        <div style={{ background: '#efebe9', height: '4px', borderRadius: '2px', overflow: 'hidden' }}>
          <div style={{ width: `${progress}%`, height: '100%', background: '#3e2723', transition: 'width 0.4s ease' }} />
        </div>
      </div>

      <h2 style={{
        fontSize: '18px',
        color: '#3e2723',
        textAlign: 'center',
        fontWeight: '800',
        margin: '10px 0'
      }}>
        どっちが気分？
      </h2>

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        width: '100%',
        maxWidth: '400px',
        margin: '0 auto',
        flex: 1,
        justifyContent: 'center'
      }}>
        {[
          { key: 'A', item: question.itemA },
          { key: 'B', item: question.itemB }
        ].map((btn) => (
          <button
            key={btn.key}
            onClick={() => onAnswer(btn.key)}
            style={{
              background: 'white',
              border: '1px solid #efebe9',
              borderRadius: '20px',
              padding: '24px 16px',
              boxShadow: '0 4px 10px rgba(0,0,0,0.03)',
              display: 'flex',
              alignItems: 'center',
              gap: '20px',
              width: '100%',
              textAlign: 'left'
            }}
          >
            <div style={{ fontSize: '48px' }}>{btn.item.emoji}</div>
            <span style={{ fontSize: '16px', fontWeight: '800', color: '#3e2723' }}>
              {btn.item.name}
            </span>
          </button>
        ))}
      </div>

      <button
        onClick={() => onAnswer('neither')}
        style={{
          background: 'none',
          border: 'none',
          color: '#8d6e63',
          fontSize: '13px',
          fontWeight: '500',
          padding: '16px',
          alignSelf: 'center'
        }}
      >
        どちらでもない
      </button>
    </div>
  );
};

export default QuestionScreen;
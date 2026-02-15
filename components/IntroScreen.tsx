import React from 'react';
import { Coffee, History, Sparkles } from 'lucide-react';
import { contrastingPairs } from '../data';

interface IntroScreenProps {
  onStart: () => void;
  hasSavedResult: boolean;
  onLoadLastResult: () => void;
}

const IntroScreen: React.FC<IntroScreenProps> = ({ onStart, hasSavedResult, onLoadLastResult }) => {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1a1a1a 0%, #3e2723 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px'
    }}>
      <div style={{
        maxWidth: '540px',
        width: '100%',
        background: 'rgba(255, 255, 255, 0.98)',
        borderRadius: '36px',
        padding: '50px 30px',
        boxShadow: '0 40px 80px rgba(0, 0, 0, 0.5)',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Subtle background decoration */}
        <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '250px', height: '250px', background: 'radial-gradient(circle, #efebe9 0%, transparent 70%)', opacity: 0.5, zIndex: 0 }} />
        
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="animate-float" style={{
            width: '86px',
            height: '86px',
            background: '#efebe9',
            borderRadius: '26px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 28px',
            boxShadow: '0 10px 20px rgba(0,0,0,0.05)'
          }}>
            <Coffee size={44} color="#3e2723" />
          </div>
          
          <h1 style={{
            fontSize: '32px',
            fontWeight: '900',
            color: '#1a1a1a',
            marginBottom: '4px',
            letterSpacing: '-0.02em'
          }}>
            Flavor Compass
          </h1>
          <p style={{
            fontSize: '12px',
            color: '#8d6e63',
            marginBottom: '32px',
            fontWeight: '900',
            letterSpacing: '0.4em',
            textTransform: 'uppercase'
          }}>
            味覚の羅針盤 v3.0
          </p>

          <div style={{
            textAlign: 'left',
            background: '#f8fafc',
            padding: '24px',
            borderRadius: '24px',
            marginBottom: '32px',
            border: '1px solid #f1f5f9'
          }}>
            <p style={{ fontSize: '15px', lineHeight: '1.8', margin: 0, color: '#475569', fontWeight: '500' }}>
              あなたの日常の「好き」から、AIが最適なコーヒーの産地と焙煎度をプロファイリング。
              <span style={{ color: '#3e2723', fontWeight: '800' }}>唯一無二の「運命の一杯」</span>を見つけ出します。
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <button
              onClick={onStart}
              style={{
                background: '#1a1a1a',
                color: 'white',
                border: 'none',
                width: '100%',
                padding: '22px',
                fontSize: '18px',
                fontWeight: '900',
                borderRadius: '20px',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              診断をはじめる
              <span style={{ fontSize: '11px', marginTop: '4px', opacity: 0.7, fontWeight: '500' }}>
                Quick Session ({contrastingPairs.length} Steps)
              </span>
            </button>

            {hasSavedResult && (
              <div 
                onClick={onLoadLastResult}
                style={{
                  background: 'linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%)',
                  padding: '16px 20px',
                  borderRadius: '20px',
                  border: '2px solid #3e2723',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  transition: 'all 0.2s',
                  textAlign: 'left'
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = '#8d6e63'}
                onMouseLeave={e => e.currentTarget.style.borderColor = '#3e2723'}
              >
                <div style={{
                  width: '40px', height: '40px', borderRadius: '12px', background: '#3e2723', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white'
                }}>
                  <History size={20} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '14px', fontWeight: '900', color: '#1a1a1a' }}>前回の診断結果</div>
                  <div style={{ fontSize: '11px', color: '#64748b', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Sparkles size={10} /> パーソナライズ済み
                  </div>
                </div>
                <div style={{ color: '#3e2723', fontWeight: '900', fontSize: '18px' }}>→</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntroScreen;
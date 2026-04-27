import React from 'react';
import { Loader2 } from 'lucide-react';

const Loading: React.FC = () => {
  return (
    <div className="main-content" style={{ flexDirection: 'column', gap: '1rem' }}>
      <Loader2 size={48} color="var(--color-primary)" className="luma-spinner" />
      <h3 style={{ color: 'var(--color-text-muted)' }}>Loading...</h3>
      <style>
        {`
          .luma-spinner {
            animation: spin 1s linear infinite;
          }
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default Loading;

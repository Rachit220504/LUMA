import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ErrorProps {
  message?: string;
  onRetry?: () => void;
}

const ErrorScreen: React.FC<ErrorProps> = ({ message = "Something went wrong", onRetry }) => {
  const navigate = useNavigate();

  return (
    <div className="main-content">
      <div className="luma-card" style={{ textAlign: 'center' }}>
        <AlertTriangle size={48} color="var(--color-error-text)" style={{ margin: '0 auto 1rem' }} />
        <h2 style={{ marginBottom: '1rem' }}>Oops!</h2>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
          {message}
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          {onRetry && (
            <button onClick={onRetry} className="luma-btn luma-btn-primary" style={{ width: 'auto', padding: '0.75rem 1.5rem' }}>
              Try Again
            </button>
          )}
          <button onClick={() => navigate('/')} className="luma-btn luma-btn-secondary" style={{ width: 'auto', padding: '0.75rem 1.5rem' }}>
            Go Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default ErrorScreen;

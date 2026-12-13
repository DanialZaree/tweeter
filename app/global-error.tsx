'use client';

import { useEffect } from 'react';

export default function GlobalError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en" className="dark">
      <head>
        <title>Something went wrong | Boblo</title>
      </head>
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem',
          backgroundColor: '#0b0f14',
          color: '#f7f9f9',
          fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '26rem',
            borderRadius: '1rem',
            backgroundColor: '#11161d',
            border: '1px solid rgba(255,255,255,0.1)',
            padding: '2rem',
            textAlign: 'center',
          }}
        >
          <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.25rem', fontWeight: 700 }}>
            Something went wrong
          </h2>
          <p style={{ margin: '0 0 1.25rem', fontSize: '0.875rem', color: '#8b98a5' }}>
            A critical error occurred while rendering Boblo. Please try reloading.
          </p>
          {error.digest && (
            <p
              style={{
                margin: '0 0 1.25rem',
                fontSize: '0.75rem',
                color: '#536471',
                fontFamily: 'monospace',
              }}
            >
              Ref: {error.digest}
            </p>
          )}
          <button
            type="button"
            onClick={() => retry()}
            style={{
              padding: '0.55rem 1.25rem',
              borderRadius: '9999px',
              border: 'none',
              backgroundColor: '#ffffff',
              color: '#000000',
              fontSize: '0.875rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}

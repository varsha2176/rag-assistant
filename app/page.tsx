'use client';

import { useState } from 'react';

export default function Home() {
  const [text, setText] = useState('');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [ingestStatus, setIngestStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleIngest = async () => {
    if (!text.trim()) {
      setIngestStatus('Please enter text to ingest');
      return;
    }

    setLoading(true);
    setIngestStatus('');

    try {
      const response = await fetch('/api/ingest', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });

      const data = await response.json();

      if (response.ok) {
        setIngestStatus(data.message);
        setText('');
      } else {
        setIngestStatus(`Error: ${data.error}`);
      }
    } catch (error) {
      setIngestStatus('Failed to ingest text');
    } finally {
      setLoading(false);
    }
  };

  const handleAsk = async () => {
    if (!question.trim()) {
      setAnswer('Please enter a question');
      return;
    }

    setLoading(true);
    setAnswer('');

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question }),
      });

      const data = await response.json();

      if (response.ok) {
        setAnswer(data.answer);
      } else {
        setAnswer(`Error: ${data.error}`);
      }
    } catch (error) {
      setAnswer('Failed to get answer');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #2c3d87ff 0%, #764ba2 100%)',
      padding: '20px'
    }}>
      {/* Header */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        marginBottom: '40px'
      }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '20px',
          padding: '30px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          textAlign: 'center'
        }}>
          <h1 style={{ 
            fontSize: '48px',
            margin: '0',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontWeight: '800'
          }}>
            🚀 RAG Assistant
          </h1>
          <p style={{ 
            fontSize: '18px',
            color: '#900f0fff',
            margin: '10px 0 0 0'
          }}>
            Retrieval-Augmented Generation System
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))',
        gap: '30px'
      }}>
        {/* Ingest Section */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          transition: 'transform 0.3s ease',
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '25px',
            color: 'white'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <div style={{
                fontSize: '32px',
              }}>📥</div>
              <div>
                <h2 style={{ 
                  margin: '0',
                  fontSize: '24px',
                  fontWeight: '700'
                }}>
                  Step 1: Ingest Data
                </h2>
                <p style={{ 
                  margin: '5px 0 0 0',
                  fontSize: '14px',
                  opacity: '0.9'
                }}>
                  Add knowledge to the system
                </p>
              </div>
            </div>
          </div>

          <div style={{ padding: '30px' }}>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter your text here... This will be stored in the RAG system for retrieval.

Example: 'The Eiffel Tower is located in Paris, France. It was completed in 1889 and stands 330 meters tall.'"
              style={{
                width: '95%',
                height: '200px',
                padding: '15px',
                fontSize: '15px',
                border: '2px solid #e0e0e0',
                borderRadius: '12px',
                marginBottom: '20px',
                fontFamily: 'inherit',
                resize: 'vertical',
                outline: 'none',
                transition: 'border-color 0.3s ease'
              }}
              onFocus={(e) => e.target.style.borderColor = '#667eea'}
              onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
            />

            <button
              onClick={handleIngest}
              disabled={loading}
              style={{
                width: '100%',
                padding: '15px 30px',
                fontSize: '16px',
                fontWeight: '600',
                background: loading ? '#ccc' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                cursor: loading ? 'not-allowed' : 'pointer',
                boxShadow: loading ? 'none' : '0 10px 25px rgba(102, 126, 234, 0.4)',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px'
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 15px 35px rgba(102, 126, 234, 0.5)';
                }
              }}
              onMouseLeave={(e) => {
                if (!loading) {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 10px 25px rgba(102, 126, 234, 0.4)';
                }
              }}
            >
              {loading ? (
                <>
                  <div style={{
                    width: '20px',
                    height: '20px',
                    border: '3px solid white',
                    borderTop: '3px solid transparent',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                  }} />
                  Processing...
                </>
              ) : (
                <>
                  📄 Ingest Text
                </>
              )}
            </button>

            {ingestStatus && (
              <div style={{
                marginTop: '20px',
                padding: '15px',
                background: ingestStatus.includes('Error') ? '#fee' : '#e8f5e9',
                border: `2px solid ${ingestStatus.includes('Error') ? '#f88' : '#4caf50'}`,
                borderRadius: '12px',
                color: ingestStatus.includes('Error') ? '#c00' : '#2e7d32',
                fontWeight: '500',
                animation: 'fadeIn 0.3s ease'
              }}>
                {ingestStatus.includes('Error') ? '❌' : '✅'} {ingestStatus}
              </div>
            )}
          </div>
        </div>

        {/* Query Section */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          transition: 'transform 0.3s ease',
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
          <div style={{
            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            padding: '25px',
            color: 'white'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <div style={{
                fontSize: '32px',
              }}>💬</div>
              <div>
                <h2 style={{ 
                  margin: '0',
                  fontSize: '24px',
                  fontWeight: '700'
                }}>
                  Step 2: Ask Questions
                </h2>
                <p style={{ 
                  margin: '5px 0 0 0',
                  fontSize: '14px',
                  opacity: '0.9'
                }}>
                  Query the ingested knowledge
                </p>
              </div>
            </div>
          </div>

          <div style={{ padding: '30px' }}>
            <div style={{ position: 'relative', marginBottom: '20px' }}>
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask a question about the ingested text..."
                style={{
                  width: '90%',
                  padding: '15px',
                  paddingRight: '50px',
                  fontSize: '15px',
                  border: '2px solid #e0e0e0',
                  borderRadius: '12px',
                  fontFamily: 'inherit',
                  outline: 'none',
                  transition: 'border-color 0.3s ease'
                }}
                onFocus={(e) => e.target.style.borderColor = '#f5576c'}
                onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && !loading) {
                    handleAsk();
                  }
                }}
              />
              <div style={{
                position: 'absolute',
                right: '15px',
                top: '50%',
                transform: 'translateY(-50%)',
                fontSize: '20px'
              }}>
                🔍
              </div>
            </div>

            <button
              onClick={handleAsk}
              disabled={loading}
              style={{
                width: '100%',
                padding: '15px 30px',
                fontSize: '16px',
                fontWeight: '600',
                background: loading ? '#ccc' : 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                cursor: loading ? 'not-allowed' : 'pointer',
                boxShadow: loading ? 'none' : '0 10px 25px rgba(245, 87, 108, 0.4)',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px'
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 15px 35px rgba(245, 87, 108, 0.5)';
                }
              }}
              onMouseLeave={(e) => {
                if (!loading) {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 10px 25px rgba(245, 87, 108, 0.4)';
                }
              }}
            >
              {loading ? (
                <>
                  <div style={{
                    width: '20px',
                    height: '20px',
                    border: '3px solid white',
                    borderTop: '3px solid transparent',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                  }} />
                  Searching...
                </>
              ) : (
                <>
                  ✨ Get Answer
                </>
              )}
            </button>

            {answer && (
              <div style={{
                marginTop: '25px',
                padding: '20px',
                background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
                borderRadius: '15px',
                border: '2px solid #ff9a76',
                animation: 'fadeIn 0.3s ease'
              }}>
                <div style={{ display: 'flex', gap: '15px' }}>
                  <div style={{
                    fontSize: '24px',
                    marginTop: '3px'
                  }}>
                    💡
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ 
                      margin: '0 0 10px 0',
                      fontSize: '18px',
                      fontWeight: '700',
                      color: '#c0392b'
                    }}>
                      Answer:
                    </h3>
                    <p style={{ 
                      margin: '0',
                      lineHeight: '1.6',
                      whiteSpace: 'pre-wrap',
                      color: '#333'
                    }}>
                      {answer}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Info Cards */}
      <div style={{
        maxWidth: '1200px',
        margin: '40px auto 0',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '20px'
      }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          padding: '20px',
          borderRadius: '15px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
          display: 'flex',
          alignItems: 'center',
          gap: '15px'
        }}>
          <div style={{
            fontSize: '40px'
          }}>⚡</div>
          <div>
            <p style={{ 
              margin: '0',
              fontSize: '16px',
              fontWeight: '700',
              color: '#333'
            }}>
              In-Memory Storage
            </p>
            <p style={{ 
              margin: '5px 0 0 0',
              fontSize: '13px',
              color: '#666'
            }}>
              Fast retrieval
            </p>
          </div>
        </div>

        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          padding: '20px',
          borderRadius: '15px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
          display: 'flex',
          alignItems: 'center',
          gap: '15px'
        }}>
          <div style={{
            fontSize: '40px'
          }}>🎯</div>
          <div>
            <p style={{ 
              margin: '0',
              fontSize: '16px',
              fontWeight: '700',
              color: '#333'
            }}>
              Smart Retrieval
            </p>
            <p style={{ 
              margin: '5px 0 0 0',
              fontSize: '13px',
              color: '#666'
            }}>
              Context-aware
            </p>
          </div>
        </div>

        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          padding: '20px',
          borderRadius: '15px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
          display: 'flex',
          alignItems: 'center',
          gap: '15px'
        }}>
          <div style={{
            fontSize: '40px'
          }}>🔒</div>
          <div>
            <p style={{ 
              margin: '0',
              fontSize: '16px',
              fontWeight: '700',
              color: '#333'
            }}>
              No External APIs
            </p>
            <p style={{ 
              margin: '5px 0 0 0',
              fontSize: '13px',
              color: '#666'
            }}>
              Fully local
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
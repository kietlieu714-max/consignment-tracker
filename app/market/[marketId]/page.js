'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';

const MARKETS = {
  zegarras: { name: "Zegarra's", location: 'Huaran' },
  winnies: { name: 'Winnies', location: 'Huaran' },
  llimpipaq: { name: 'Llimpipaq', location: 'Arin' }
};

export default function MarketView() {
  const params = useParams();
  const marketId = params.marketId;
  const market = MARKETS[marketId];

  const [dropOffs, setDropOffs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMarketDropOffs();
  }, []);

  const fetchMarketDropOffs = async () => {
    try {
      const res = await fetch(`/api/dropoffs?market=${marketId}`);
      const data = await res.json();
      setDropOffs(data);
    } catch (error) {
      console.error('Error fetching drop-offs:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!market) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        background: '#f7fafc',
        padding: '20px'
      }}>
        <div style={{
          background: 'white',
          padding: '32px',
          borderRadius: '12px',
          textAlign: 'center',
          maxWidth: '400px'
        }}>
          <h1 style={{ fontSize: '24px', marginBottom: '8px' }}>Market Not Found</h1>
          <p style={{ color: '#718096' }}>Invalid market ID</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: '#f7fafc',
        fontFamily: 'system-ui, -apple-system, sans-serif'
      }}>
        Loading...
      </div>
    );
  }

  const totalPacks = dropOffs.reduce((sum, d) => sum + d.packs_dropped, 0);
  const totalCommission = totalPacks * 2;
  const totalValue = dropOffs.reduce((sum, d) => sum + (d.packs_dropped * d.price), 0);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '24px',
          marginBottom: '20px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
          <h1 style={{
            margin: '0 0 4px 0',
            fontSize: '28px',
            fontWeight: '700',
            color: '#1a202c'
          }}>
            {market.name}
          </h1>
          <p style={{
            margin: 0,
            color: '#718096',
            fontSize: '14px'
          }}>
            {market.location} • Vietnamese Food Consignment
          </p>
        </div>

        {/* Summary */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '24px',
          marginBottom: '20px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{
            margin: '0 0 16px 0',
            fontSize: '18px',
            fontWeight: '600',
            color: '#1a202c'
          }}>
            Summary
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '16px'
          }}>
            <div style={{
              background: '#f7fafc',
              padding: '16px',
              borderRadius: '8px'
            }}>
              <div style={{ fontSize: '13px', color: '#718096', marginBottom: '4px' }}>
                Total Packs
              </div>
              <div style={{ fontSize: '24px', fontWeight: '700', color: '#1a202c' }}>
                {totalPacks}
              </div>
            </div>

            <div style={{
              background: '#f7fafc',
              padding: '16px',
              borderRadius: '8px'
            }}>
              <div style={{ fontSize: '13px', color: '#718096', marginBottom: '4px' }}>
                Your Commission
              </div>
              <div style={{ fontSize: '24px', fontWeight: '700', color: '#48bb78' }}>
                s/. {totalCommission}
              </div>
            </div>
          </div>

          <div style={{
            marginTop: '16px',
            padding: '12px',
            background: '#edf2f7',
            borderRadius: '8px',
            fontSize: '14px',
            color: '#4a5568'
          }}>
            <strong>Total Value:</strong> s/. {totalValue} @ s/. 29/pack
          </div>
        </div>

        {/* Drop-offs */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '24px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{
            margin: '0 0 16px 0',
            fontSize: '18px',
            fontWeight: '600',
            color: '#1a202c'
          }}>
            Drop-off History
          </h2>

          {dropOffs.length > 0 ? (
            <div>
              {dropOffs.map((dropOff, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '16px',
                    borderBottom: idx < dropOffs.length - 1 ? '1px solid #e2e8f0' : 'none'
                  }}
                >
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'start',
                    marginBottom: '8px'
                  }}>
                    <div>
                      <div style={{
                        fontWeight: '600',
                        fontSize: '16px',
                        color: '#1a202c',
                        marginBottom: '4px'
                      }}>
                        {dropOff.product}
                      </div>
                      <div style={{ fontSize: '14px', color: '#4a5568' }}>
                        {dropOff.packs_dropped} packs @ s/. {dropOff.price}
                      </div>
                      {dropOff.free_samples > 0 && (
                        <div style={{
                          fontSize: '14px',
                          color: '#48bb78',
                          marginTop: '4px'
                        }}>
                          + {dropOff.free_samples} free sample
                          {dropOff.recipient_name && ` for ${dropOff.recipient_name}`}
                        </div>
                      )}
                    </div>
                    <div style={{
                      background: '#f7fafc',
                      padding: '6px 12px',
                      borderRadius: '6px',
                      fontSize: '14px',
                      fontWeight: '600',
                      color: '#48bb78'
                    }}>
                      s/. {dropOff.packs_dropped * 2}
                    </div>
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: '#a0aec0',
                    marginTop: '8px'
                  }}>
                    {new Date(dropOff.created_at).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p style={{
              color: '#a0aec0',
              fontSize: '14px',
              textAlign: 'center',
              margin: '32px 0'
            }}>
              No drop-offs recorded yet
            </p>
          )}
        </div>

        {/* Footer */}
        <div style={{
          marginTop: '20px',
          textAlign: 'center',
          color: 'white',
          fontSize: '13px',
          opacity: 0.8
        }}>
          Sacred Valley Vietnamese Food 🌿
        </div>
      </div>
    </div>
  );
}

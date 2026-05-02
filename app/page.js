'use client';
import { useState, useEffect } from 'react';

const MARKETS = [
  { id: 'zegarras', name: "Zegarra's", location: 'Huaran' },
  { id: 'winnies', name: 'Winnies', location: 'Huaran' },
  { id: 'llimpipaq', name: 'Llimpipaq', location: 'Arin' }
];

const PRODUCTS = [
  'Tequenos de Vietnam',
  'Lemongrass Chicken Skewers',
  'Kim Chi'
];

export default function Home() {
  const [dropOffs, setDropOffs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    market: '',
    product: '',
    packsDropped: '',
    freeSamples: '',
    recipientName: '',
    price: 29,
    commission: 2
  });
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchDropOffs();
  }, []);

  const fetchDropOffs = async () => {
    try {
      const res = await fetch('/api/dropoffs');
      const data = await res.json();
      setDropOffs(data);
    } catch (error) {
      console.error('Error fetching drop-offs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const res = await fetch('/api/dropoffs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await res.json();
      
      if (res.ok) {
        setMessage('✓ Drop-off recorded!');
        setFormData({
          market: '',
          product: '',
          packsDropped: '',
          freeSamples: '',
          recipientName: '',
          price: 29,
          commission: 2
        });
        setShowForm(false);
        fetchDropOffs();
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (error) {
      setMessage('Error recording drop-off');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const generateWhatsAppMessage = (market) => {
    const marketDropOffs = dropOffs.filter(d => d.market === market.id);
    const totalPacks = marketDropOffs.reduce((sum, d) => sum + d.packs_dropped, 0);
    const totalCommission = totalPacks * 2;
    
    let msg = `Hola ${market.name}! 🌿\n\n`;
    msg += `Resumen de consignación:\n\n`;
    
    marketDropOffs.forEach(d => {
      msg += `📦 ${d.product}\n`;
      msg += `   ${d.packs_dropped} packs (s/. ${d.price} c/u)\n`;
      if (d.free_samples > 0) {
        msg += `   + ${d.free_samples} muestra gratis${d.recipient_name ? ` para ${d.recipient_name}` : ''}\n`;
      }
      msg += `\n`;
    });
    
    msg += `Total packs: ${totalPacks}\n`;
    msg += `Comisión: s/. ${totalCommission} (s/. 2 por pack)\n\n`;
    msg += `Gracias por el apoyo! 🙏`;
    
    const encoded = encodeURIComponent(msg);
    return `https://wa.me/?text=${encoded}`;
  };

  const copyMarketLink = (marketId) => {
    const url = `${window.location.origin}/market/${marketId}`;
    navigator.clipboard.writeText(url);
    setMessage('✓ Link copied!');
    setTimeout(() => setMessage(''), 2000);
  };

  if (loading) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        fontFamily: 'system-ui, -apple-system, sans-serif'
      }}>
        Loading...
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '24px',
          marginBottom: '20px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
          <h1 style={{
            margin: '0 0 8px 0',
            fontSize: '28px',
            fontWeight: '700',
            color: '#1a202c'
          }}>
            🥟 Consignment Tracker
          </h1>
          <p style={{
            margin: 0,
            color: '#718096',
            fontSize: '14px'
          }}>
            Sacred Valley Vietnamese Food
          </p>
        </div>

        {/* Message */}
        {message && (
          <div style={{
            background: message.includes('Error') ? '#fed7d7' : '#c6f6d5',
            color: message.includes('Error') ? '#742a2a' : '#22543d',
            padding: '12px 16px',
            borderRadius: '8px',
            marginBottom: '20px',
            fontSize: '14px',
            fontWeight: '500'
          }}>
            {message}
          </div>
        )}

        {/* Quick Actions */}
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
            Quick Actions
          </h2>
          
          <button
            onClick={() => setShowForm(!showForm)}
            style={{
              width: '100%',
              background: '#667eea',
              color: 'white',
              border: 'none',
              padding: '14px',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              marginBottom: '12px'
            }}
          >
            {showForm ? '− Cancel' : '+ New Drop-off'}
          </button>

          {showForm && (
            <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '6px', 
                  fontSize: '14px',
                  fontWeight: '500',
                  color: '#4a5568'
                }}>
                  Market
                </label>
                <select
                  value={formData.market}
                  onChange={(e) => setFormData({...formData, market: e.target.value})}
                  required
                  style={{
                    width: '100%',
                    padding: '10px',
                    borderRadius: '6px',
                    border: '1px solid #e2e8f0',
                    fontSize: '14px'
                  }}
                >
                  <option value="">Select market...</option>
                  {MARKETS.map(m => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({m.location})
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '6px', 
                  fontSize: '14px',
                  fontWeight: '500',
                  color: '#4a5568'
                }}>
                  Product
                </label>
                <select
                  value={formData.product}
                  onChange={(e) => setFormData({...formData, product: e.target.value})}
                  required
                  style={{
                    width: '100%',
                    padding: '10px',
                    borderRadius: '6px',
                    border: '1px solid #e2e8f0',
                    fontSize: '14px'
                  }}
                >
                  <option value="">Select product...</option>
                  {PRODUCTS.map(p => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
                <div>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '6px', 
                    fontSize: '14px',
                    fontWeight: '500',
                    color: '#4a5568'
                  }}>
                    Packs Dropped
                  </label>
                  <input
                    type="number"
                    value={formData.packsDropped}
                    onChange={(e) => setFormData({...formData, packsDropped: e.target.value})}
                    required
                    min="0"
                    style={{
                      width: '100%',
                      padding: '10px',
                      borderRadius: '6px',
                      border: '1px solid #e2e8f0',
                      fontSize: '14px'
                    }}
                  />
                </div>

                <div>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '6px', 
                    fontSize: '14px',
                    fontWeight: '500',
                    color: '#4a5568'
                  }}>
                    Free Samples
                  </label>
                  <input
                    type="number"
                    value={formData.freeSamples}
                    onChange={(e) => setFormData({...formData, freeSamples: e.target.value})}
                    min="0"
                    style={{
                      width: '100%',
                      padding: '10px',
                      borderRadius: '6px',
                      border: '1px solid #e2e8f0',
                      fontSize: '14px'
                    }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '6px', 
                  fontSize: '14px',
                  fontWeight: '500',
                  color: '#4a5568'
                }}>
                  Sample Recipient (optional)
                </label>
                <input
                  type="text"
                  value={formData.recipientName}
                  onChange={(e) => setFormData({...formData, recipientName: e.target.value})}
                  placeholder="Max, daughter, etc."
                  style={{
                    width: '100%',
                    padding: '10px',
                    borderRadius: '6px',
                    border: '1px solid #e2e8f0',
                    fontSize: '14px'
                  }}
                />
              </div>

              <button
                type="submit"
                style={{
                  width: '100%',
                  background: '#48bb78',
                  color: 'white',
                  border: 'none',
                  padding: '14px',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Save Drop-off
              </button>
            </form>
          )}
        </div>

        {/* Markets Overview */}
        {MARKETS.map(market => {
          const marketDropOffs = dropOffs.filter(d => d.market === market.id);
          const totalPacks = marketDropOffs.reduce((sum, d) => sum + d.packs_dropped, 0);
          const totalCommission = totalPacks * 2;

          return (
            <div
              key={market.id}
              style={{
                background: 'white',
                borderRadius: '16px',
                padding: '24px',
                marginBottom: '20px',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
              }}
            >
              <div style={{ marginBottom: '16px' }}>
                <h3 style={{
                  margin: '0 0 4px 0',
                  fontSize: '20px',
                  fontWeight: '600',
                  color: '#1a202c'
                }}>
                  {market.name}
                </h3>
                <p style={{
                  margin: 0,
                  fontSize: '13px',
                  color: '#718096'
                }}>
                  {market.location}
                </p>
              </div>

              {marketDropOffs.length > 0 ? (
                <>
                  {marketDropOffs.map((dropOff, idx) => (
                    <div
                      key={idx}
                      style={{
                        background: '#f7fafc',
                        padding: '12px',
                        borderRadius: '8px',
                        marginBottom: '8px',
                        fontSize: '14px'
                      }}
                    >
                      <div style={{ fontWeight: '600', color: '#2d3748', marginBottom: '4px' }}>
                        {dropOff.product}
                      </div>
                      <div style={{ color: '#4a5568' }}>
                        {dropOff.packs_dropped} packs @ s/. {dropOff.price}
                        {dropOff.free_samples > 0 && (
                          <span style={{ color: '#48bb78', marginLeft: '8px' }}>
                            + {dropOff.free_samples} free
                            {dropOff.recipient_name && ` (${dropOff.recipient_name})`}
                          </span>
                        )}
                      </div>
                      <div style={{ color: '#a0aec0', fontSize: '12px', marginTop: '4px' }}>
                        {new Date(dropOff.created_at).toLocaleDateString()}
                      </div>
                    </div>
                  ))}

                  <div style={{
                    borderTop: '2px solid #e2e8f0',
                    paddingTop: '12px',
                    marginTop: '12px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '14px',
                    fontWeight: '600'
                  }}>
                    <span>Total: {totalPacks} packs</span>
                    <span style={{ color: '#48bb78' }}>s/. {totalCommission} commission</span>
                  </div>

                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: '1fr 1fr', 
                    gap: '8px',
                    marginTop: '16px'
                  }}>
                    <button
                      onClick={() => window.open(generateWhatsAppMessage(market), '_blank')}
                      style={{
                        background: '#25D366',
                        color: 'white',
                        border: 'none',
                        padding: '10px',
                        borderRadius: '6px',
                        fontSize: '14px',
                        fontWeight: '600',
                        cursor: 'pointer'
                      }}
                    >
                      📱 WhatsApp
                    </button>

                    <button
                      onClick={() => copyMarketLink(market.id)}
                      style={{
                        background: '#4299e1',
                        color: 'white',
                        border: 'none',
                        padding: '10px',
                        borderRadius: '6px',
                        fontSize: '14px',
                        fontWeight: '600',
                        cursor: 'pointer'
                      }}
                    >
                      🔗 Copy Link
                    </button>
                  </div>
                </>
              ) : (
                <p style={{ color: '#a0aec0', fontSize: '14px', margin: 0 }}>
                  No drop-offs yet
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

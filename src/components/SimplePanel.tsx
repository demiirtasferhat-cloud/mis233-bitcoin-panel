import React, { useState, useEffect } from 'react';
import { PanelProps } from '@grafana/data';
import { SimpleOptions } from 'types';
import { css, cx } from '@emotion/css';
import { useStyles2 } from '@grafana/ui';

interface Props extends PanelProps<SimpleOptions> {}

const getStyles = (statusColor: string) => {
  return {
    container: css`
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(0,0,0,0.2) 100%);
      border-radius: 8px;
      border-bottom: 6px solid ${statusColor};
      transition: all 0.5s ease;
      position: relative;
    `,
    price: css`
      font-weight: bold;
      letter-spacing: -1px;
      margin: 10px 0;
      color: white;
    `,
    diff: css`
      font-size: 0.8em;
      padding: 4px 10px;
      border-radius: 20px;
      background: ${statusColor}22;
      color: ${statusColor};
      font-weight: bold;
    `,
    sparkline: css`
      fill: none;
      stroke: ${statusColor};
      stroke-width: 3;
      stroke-linecap: round;
      transition: all 0.5s ease;
    `,
    error: css`
      color: #ff7383;
      font-size: 12px;
      position: absolute;
      top: 10px;
      background: rgba(0,0,0,0.7);
      padding: 5px;
      border-radius: 4px;
    `
  };
};

export const SimplePanel: React.FC<Props> = ({ options, width, height }) => {
  const [apiData, setApiData] = useState<number | null>(null);
  const [prevPrice, setPrevPrice] = useState<number | null>(null);
  const [history, setHistory] = useState<number[]>([]);
  const [apiError, setApiError] = useState<string | null>(null);
  
  // Renk mantığı: Kullanıcı turuncu (varsayılan) dışında bir renk seçerse o rengi kullan, 
  // yoksa fiyat artış/azalışına göre yeşil/kırmızı yap.
  const isRising = apiData !== null && prevPrice !== null ? apiData >= prevPrice : true;
  const statusColor = (options.backgroundColor && options.backgroundColor !== 'orange' && options.backgroundColor !== 'semi-dark-orange') 
    ? options.backgroundColor 
    : (isRising ? '#73bf69' : '#f2495d');

  const styles = useStyles2(() => getStyles(statusColor));

  useEffect(() => {
    if (!options.apiUrl) {
      setApiError("Lütfen bir API URL giriniz.");
      return;
    }

    const fetchData = () => {
      fetch(`${options.apiUrl}?t=${new Date().getTime()}`)
        .then(r => {
          if (!r.ok) throw new Error(`Bağlantı Hatası: ${r.status}`);
          return r.json();
        })
        .then(json => {
          if (json.data && json.data.amount) {
            const price = parseFloat(json.data.amount);
            setApiData(current => {
              setPrevPrice(current);
              return price;
            });
            setHistory(h => [...h.slice(-19), price]);
            setApiError(null);
          } else {
            throw new Error("Geçersiz API Yanıtı");
          }
        })
        .catch(err => {
          setApiError(err.message);
          setApiData(null); // Hata durumunda fiyatı gizle
        });
    };

    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, [options.apiUrl]);

  const generatePoints = () => {
    if (history.length < 2) return "";
    return history.map((val, i) => {
      const x = (i / (history.length - 1)) * (width * 0.75);
      const min = Math.min(...history);
      const max = Math.max(...history);
      const range = max - min || 1;
      const y = 45 - ((val - min) / range) * 40;
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
  };

  return (
    <div className={styles.container}>
      {apiError && <div className={styles.error}>⚠️ {apiError}</div>}
      
      {/* Sağ menüdeki "BITCOIN CANLI TAKİP" yazısı buraya bağlandı */}
      <div style={{ fontSize: '12px', opacity: 0.6, fontWeight: 'bold' }}>
        {options.text ? options.text.toUpperCase() : 'BITCOIN (BTC/USD)'}
      </div>
      
      <div className={styles.price} style={{ fontSize: `${options.fontSize * 1.5}px` }}>
        {apiData ? `$${apiData.toLocaleString(undefined, { minimumFractionDigits: 2 })}` : '...'}
      </div>

      <div className={styles.diff}>
        {isRising ? '▲' : '▼'} {apiData && prevPrice ? Math.abs(apiData - prevPrice).toFixed(2) : '0.00'} USD
      </div>

      <svg width={width * 0.75} height="50" style={{ marginTop: '15px' }}>
        <path d={generatePoints()} className={styles.sparkline} />
      </svg>
      
      <div style={{ fontSize: '9px', marginTop: '10px', opacity: 0.3 }}>
        CANLI • {new Date().toLocaleTimeString()}
      </div>
    </div>
  );
};

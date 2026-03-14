'use client';
import { useState, useEffect } from 'react';

const LOUIS = {
  name: '루이',
  nameEn: 'Louis',
  breed: '랙돌 (Ragdoll)',
  gender: '♂ 남자아이',
  color: '#b8d4e3',
  colorDark: '#7bacc8',
  emoji: '🩵',
  traits: ['온순한 성격', '안기는 걸 좋아해요', '블루아이 왕자님', '털이 비단결'],
  desc: '세상에서 가장 온순한 젠틀맨. 파란 눈으로 바라보면 심장이 녹아요. 안아주면 축 늘어지는 봉제인형 같은 아이.',
  facts: [
    { icon: '👁️', label: '눈 색깔', value: '사파이어 블루' },
    { icon: '🎂', label: '성격', value: '온순, 다정, 느긋' },
    { icon: '💤', label: '취미', value: '낮잠, 안기기' },
    { icon: '🍗', label: '좋아하는 것', value: '참치 츄르' },
  ],
  images: [
    'https://images.unsplash.com/photo-1721472759580-45b18b23fa26?w=800&q=80',
    'https://images.unsplash.com/photo-1586289883499-f11d28aaf52f?w=800&q=80',
    'https://images.unsplash.com/photo-1620933288385-b2f6f1931d9e?w=800&q=80',
  ],
};

const COCO = {
  name: '코코',
  nameEn: 'Coco',
  breed: '브리티쉬 숏헤어 (British Shorthair)',
  gender: '♂ 남자아이',
  color: '#d4a574',
  colorDark: '#b8875a',
  emoji: '🧡',
  traits: ['도도한 매력', '통통한 볼살', '갈색 털 뭉치', '독립적인 성격'],
  desc: '동글동글 통통한 볼살의 도도한 왕자님. 혼자만의 시간도 중요하지만, 가끔 다가와서 꾹꾹이 해주는 츤데레.',
  facts: [
    { icon: '🟤', label: '털 색깔', value: '시나몬 브라운' },
    { icon: '🎂', label: '성격', value: '도도, 츤데레, 독립적' },
    { icon: '🛋️', label: '취미', value: '창밖 구경, 꾹꾹이' },
    { icon: '🐟', label: '좋아하는 것', value: '연어, 높은 곳' },
  ],
  images: [
    'https://images.unsplash.com/photo-1610121172299-5f3c7c55bccd?w=800&q=80',
    'https://images.unsplash.com/photo-1704705181554-e9ed97347347?w=800&q=80',
    'https://images.unsplash.com/photo-1704705801562-56edab12f149?w=800&q=80',
  ],
};

function Paw({ style }) {
  return <span style={{ fontSize: 20, opacity: 0.15, position: 'absolute', ...style }}>🐾</span>;
}

function CatCard({ cat, delay, reverse }) {
  const [imgIdx, setImgIdx] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setImgIdx(i => (i + 1) % cat.images.length), 4000);
    return () => clearInterval(id);
  }, [cat.images.length]);

  return (
    <div style={{
      display: 'flex', flexDirection: reverse ? 'row-reverse' : 'row',
      gap: 40, alignItems: 'center', padding: '40px 0',
      animation: `fadeInUp 0.8s ease-out ${delay}s forwards`,
      opacity: 0,
      flexWrap: 'wrap', justifyContent: 'center',
    }}>
      {/* Photo */}
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          width: 340, height: 400, borderRadius: 24,
          overflow: 'hidden', position: 'relative',
          boxShadow: hovered ? `0 20px 60px ${cat.color}60` : 'var(--shadow-lg)',
          transition: 'all 0.4s ease',
          transform: hovered ? 'scale(1.02) rotate(-1deg)' : 'scale(1)',
          flexShrink: 0, cursor: 'pointer',
        }}
        onClick={() => setImgIdx(i => (i + 1) % cat.images.length)}
      >
        {cat.images.map((img, i) => (
          <div key={i} style={{
            position: 'absolute', inset: 0,
            backgroundImage: `url(${img})`,
            backgroundSize: 'cover', backgroundPosition: 'center',
            opacity: imgIdx === i ? 1 : 0,
            transition: 'opacity 0.8s ease',
          }} />
        ))}
        {/* Name badge */}
        <div style={{
          position: 'absolute', bottom: 16, left: 16,
          background: 'rgba(255,255,255,0.9)',
          backdropFilter: 'blur(10px)',
          borderRadius: 14, padding: '10px 18px',
          display: 'flex', alignItems: 'center', gap: 8,
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        }}>
          <span style={{ fontSize: 24 }}>{cat.emoji}</span>
          <div>
            <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--text)' }}>{cat.name}</div>
            <div style={{ fontSize: 11, color: 'var(--text3)' }}>{cat.nameEn}</div>
          </div>
        </div>
        {/* Click hint */}
        <div style={{
          position: 'absolute', top: 12, right: 12,
          background: 'rgba(0,0,0,0.3)', borderRadius: 99,
          padding: '4px 10px', fontSize: 10, color: '#fff',
          backdropFilter: 'blur(4px)',
        }}>
          📷 {imgIdx + 1}/{cat.images.length}
        </div>
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 280, maxWidth: 420 }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          background: `${cat.color}30`, color: cat.colorDark,
          padding: '6px 14px', borderRadius: 99, fontSize: 12, fontWeight: 600,
          marginBottom: 12,
        }}>
          {cat.emoji} {cat.breed}
        </div>
        <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 4, color: 'var(--text)' }}>
          {cat.name} <span style={{ fontSize: 20, fontWeight: 400, color: 'var(--text3)' }}>{cat.nameEn}</span>
        </h2>
        <div style={{ fontSize: 14, color: cat.colorDark, fontWeight: 600, marginBottom: 16 }}>
          {cat.gender}
        </div>
        <p style={{ fontSize: 15, lineHeight: 1.8, color: 'var(--text2)', marginBottom: 20 }}>
          {cat.desc}
        </p>

        {/* Traits */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
          {cat.traits.map((t, i) => (
            <span key={i} className="wiggle" style={{
              background: 'var(--card)', border: `1.5px solid ${cat.color}`,
              borderRadius: 99, padding: '6px 14px', fontSize: 13, fontWeight: 600,
              color: cat.colorDark, cursor: 'default',
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
            }}>
              {t}
            </span>
          ))}
        </div>

        {/* Facts */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10,
        }}>
          {cat.facts.map((f, i) => (
            <div key={i} style={{
              background: 'var(--card)', borderRadius: 14, padding: '12px 14px',
              boxShadow: 'var(--shadow)',
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <span style={{ fontSize: 22 }}>{f.icon}</span>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 500 }}>{f.label}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>{f.value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [hearts, setHearts] = useState([]);

  const addHeart = (e) => {
    const id = Date.now();
    const x = e.clientX;
    const y = e.clientY;
    setHearts(prev => [...prev, { id, x, y }]);
    setTimeout(() => setHearts(prev => prev.filter(h => h.id !== id)), 1000);
  };

  return (
    <div onClick={addHeart} style={{ minHeight: '100vh', position: 'relative', cursor: 'default' }}>
      {/* Click hearts */}
      {hearts.map(h => (
        <span key={h.id} style={{
          position: 'fixed', left: h.x - 12, top: h.y - 12,
          fontSize: 24, pointerEvents: 'none', zIndex: 999,
          animation: 'heartbeat 0.5s ease, fadeInUp 1s ease forwards reverse',
        }}>💕</span>
      ))}

      {/* Background paws */}
      <Paw style={{ top: '8%', left: '5%', transform: 'rotate(-30deg)', fontSize: 40 }} />
      <Paw style={{ top: '15%', right: '8%', transform: 'rotate(20deg)', fontSize: 30 }} />
      <Paw style={{ top: '45%', left: '3%', transform: 'rotate(-10deg)', fontSize: 35 }} />
      <Paw style={{ top: '70%', right: '5%', transform: 'rotate(35deg)', fontSize: 28 }} />
      <Paw style={{ top: '85%', left: '10%', transform: 'rotate(-25deg)', fontSize: 32 }} />

      {/* Hero */}
      <header style={{
        textAlign: 'center', padding: '80px 20px 40px',
        position: 'relative',
      }}>
        <div className="float" style={{
          fontSize: 64, marginBottom: 16,
          filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.1))',
        }}>🐱🐱</div>
        <h1 style={{
          fontSize: 48, fontWeight: 800, letterSpacing: '-1px',
          background: 'linear-gradient(135deg, var(--louis-dark), var(--heart), var(--coco-dark))',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          animation: 'fadeInUp 0.6s ease-out',
          lineHeight: 1.2,
        }}>
          루이 & 코코
        </h1>
        <p style={{
          fontSize: 18, color: 'var(--text2)', marginTop: 12,
          animation: 'fadeInUp 0.6s ease-out 0.15s forwards', opacity: 0,
        }}>
          우리집 귀요미 고양이들을 소개합니다 🐾
        </p>
        <div style={{
          display: 'flex', justifyContent: 'center', gap: 16, marginTop: 24,
          animation: 'fadeInUp 0.6s ease-out 0.3s forwards', opacity: 0,
        }}>
          <a href="#louis" style={{
            background: 'var(--louis)', color: '#fff', border: 'none',
            borderRadius: 99, padding: '12px 28px', fontSize: 15, fontWeight: 700,
            textDecoration: 'none', boxShadow: `0 4px 16px ${LOUIS.color}60`,
            transition: 'transform 0.2s', display: 'inline-block',
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >🩵 루이 만나기</a>
          <a href="#coco" style={{
            background: 'var(--coco)', color: '#fff', border: 'none',
            borderRadius: 99, padding: '12px 28px', fontSize: 15, fontWeight: 700,
            textDecoration: 'none', boxShadow: `0 4px 16px ${COCO.color}60`,
            transition: 'transform 0.2s', display: 'inline-block',
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >🧡 코코 만나기</a>
        </div>
      </header>

      {/* Louis */}
      <section id="louis" style={{
        maxWidth: 960, margin: '0 auto', padding: '20px 24px 60px',
      }}>
        <CatCard cat={LOUIS} delay={0.2} reverse={false} />
      </section>

      {/* Divider */}
      <div style={{ textAlign: 'center', padding: '20px 0' }}>
        <span style={{
          fontSize: 32, display: 'inline-block',
          animation: 'heartbeat 1.5s ease-in-out infinite',
        }}>💕</span>
      </div>

      {/* Coco */}
      <section id="coco" style={{
        maxWidth: 960, margin: '0 auto', padding: '20px 24px 60px',
      }}>
        <CatCard cat={COCO} delay={0.2} reverse={true} />
      </section>

      {/* Together section */}
      <section style={{
        background: 'linear-gradient(180deg, transparent, rgba(232,85,109,0.05), transparent)',
        padding: '60px 24px 80px', textAlign: 'center',
      }}>
        <h2 style={{
          fontSize: 32, fontWeight: 800, marginBottom: 12,
          color: 'var(--heart)',
        }}>
          함께라서 더 행복해요 🏠
        </h2>
        <p style={{ fontSize: 15, color: 'var(--text2)', lineHeight: 1.8, maxWidth: 480, margin: '0 auto 32px' }}>
          온순한 루이와 도도한 코코.<br />
          성격은 정반대지만 함께 있으면 세상 가장 따뜻한 공간이 돼요.<br />
          매일매일이 루이코코와 함께하는 행복한 고양이 라이프 🐾
        </p>

        {/* Comparison */}
        <div style={{
          display: 'flex', justifyContent: 'center', gap: 20, flexWrap: 'wrap',
          maxWidth: 600, margin: '0 auto',
        }}>
          {[
            { label: '루이', icon: '😴', trait: '안기면 녹아요', color: 'var(--louis)' },
            { label: 'VS', icon: '⚡', trait: '', color: 'var(--heart)' },
            { label: '코코', icon: '😼', trait: '먼저 다가가세요', color: 'var(--coco)' },
          ].map((item, i) => (
            <div key={i} className="wiggle" style={{
              background: 'var(--card)', borderRadius: 20, padding: i === 1 ? '20px 16px' : '20px 28px',
              boxShadow: 'var(--shadow)', textAlign: 'center',
              border: i === 1 ? 'none' : `2px solid ${item.color}30`,
              minWidth: i === 1 ? 60 : 160,
            }}>
              <div style={{ fontSize: 36, marginBottom: 8 }}>{item.icon}</div>
              <div style={{ fontSize: 16, fontWeight: 800, color: item.color }}>{item.label}</div>
              {item.trait && <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 4 }}>{item.trait}</div>}
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        textAlign: 'center', padding: '32px 20px 40px',
        borderTop: '1px solid rgba(212,165,116,0.2)',
      }}>
        <div style={{ fontSize: 28, marginBottom: 8 }}>🐱💕🐱</div>
        <div style={{ fontSize: 13, color: 'var(--text3)' }}>
          루이 & 코코의 집사가 만든 사이트
        </div>
        <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 4, opacity: 0.6 }}>
          © 2026 Louis & Coco House
        </div>
      </footer>
    </div>
  );
}

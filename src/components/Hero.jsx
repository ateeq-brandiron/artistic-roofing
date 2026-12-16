import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section id="hero" style={{
      position: 'relative',
      width: '100%',
      minHeight: 'max(580px, 56.25vw)',
      backgroundImage: 'linear-gradient(180deg, rgba(0,0,0,0.00) 30%, rgba(0,0,0,0.18) 65%, rgba(0,0,0,0.38) 100%), url(/img/homepage/home-hero.jpg)',
      backgroundSize: '100% auto',
      backgroundPosition: 'center top',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end',
      overflow: 'hidden',
    }}>

      <div style={{ position: 'relative', maxWidth: 1440, margin: '0 auto', width: '100%', padding: 'clamp(60px,8vw,120px) clamp(20px,5vw,76px) clamp(56px,6vw,88px)' }}>
        {/* Row: left col + right col */}
        {/* All content stacked on the left – right side shows the house */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 480 }}>
          <h1 style={{
            fontFamily: 'Playfair Display, serif',
            fontWeight: 900,
            fontSize: 'clamp(36px, 5.2vw, 68px)',
            lineHeight: '116%',
            color: '#fff',
            margin: 0,
          }}>
            Artistic Roofing Systems LLC
          </h1>

          <p style={{
            fontFamily: 'Outfit, sans-serif',
            fontWeight: 500,
            fontSize: 'clamp(15px, 1.5vw, 17px)',
            lineHeight: '165%',
            color: '#fff',
            margin: 0,
          }}>
            At Artistic Roofing Systems, we bring quality craftsmanship and long-lasting protection to homes and commercial properties throughout Cochise County. Whether you need a quick repair, a complete roof replacement, or seamless gutter installation. We are deeply rooted in Sierra Vista and serving communities across Cochise County, we treat every property like it's our own.
          </p>

          <Link
            to="/contact"
            className="btn-dark"
            style={{
              alignSelf: 'flex-start',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 20,
              padding: 'clamp(14px,2vw,18px) clamp(24px,2.5vw,36px)',
              background: '#fff',
              border: '2px solid #fff',
              borderRadius: 10,
              fontFamily: 'Outfit, sans-serif',
              fontWeight: 600,
              fontSize: 'clamp(15px, 1.8vw, 18px)',
              color: '#1e1e1e',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
            }}>
            Request Your Free Roofing Estimate
            <img src="/img/call-made-2.svg" alt="" style={{ width: 14, height: 14 }} />
          </Link>
        </div>
      </div>
    </section>
  );
}

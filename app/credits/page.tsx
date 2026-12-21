import NavigationArrow from '../navigation-arrow';
import Link from 'next/link';
export default function Credits() {
  return (
    <main style={{ maxWidth: 720, margin: '80px auto', padding: '24px', lineHeight: 1.8 }}>
      <Link className="detail-nav-link" href="/">
        <NavigationArrow /> Back to portfolio
      </Link>
      <h1>Asset credits</h1>
      <h2>Stylized planet</h2>
      <p>
        3D model by cmzw.{' '}
        <a href="https://sketchfab.com/3d-models/stylized-planet-789725db86f547fc9163b00f302c3e70">
          Original model
        </a>
        , licensed under{' '}
        <a href="https://creativecommons.org/licenses/by/4.0/">
          Creative Commons Attribution 4.0 International
        </a>
        . The model is displayed with custom lighting, scale and rotation.
      </p>
    </main>
  );
}

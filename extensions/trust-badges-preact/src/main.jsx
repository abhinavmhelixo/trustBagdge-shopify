import {  render } from 'preact';
import { useEffect, useState } from 'preact/hooks';

function TrustBadgesWidget() {
  const [badges, setBadges] = useState([]);
  const shop = window.Shopify?.shop || document.cookie.match(/shop=([^;]+)/)?.[1] || "";

  useEffect(() => {
    fetch(`https://results-closing-birds-representing.trycloudflare.com/api/badges?shop=${encodeURIComponent(shop)}`)
      .then(res => res.json())
      .then(data => setBadges(data.selectedBadges || []));
  }, []);

  return (
    <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
      {badges.map((key) => (
        <img
          key={key}
          src={`https://results-closing-birds-representing.trycloudflare.com/badges/${key.toLowerCase()}.png`}
          alt={key}
          style={{ width: '40px', height: '40px', objectFit: 'contain' }}
        />
      ))}
    </div>
  );
}

const productForm = document.querySelector('.product-form__buttons');
const mountPoint = document.createElement('div');
mountPoint.id = 'trust-badges-widget';

if (productForm) {
  productForm.after(mountPoint);
} else {
  document.querySelector('main')?.appendChild(mountPoint);
}

render(<TrustBadgesWidget />, mountPoint);
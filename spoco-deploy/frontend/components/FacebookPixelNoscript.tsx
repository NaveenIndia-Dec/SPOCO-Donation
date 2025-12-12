export default function FacebookPixelNoscript() {
  const pixelId = process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID || '1549451036251789'
  
  if (!pixelId) {
    return null
  }

  return (
    <noscript>
      <img
        height="1"
        width="1"
        style={{ display: 'none' }}
        src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`}
        alt=""
        loading="lazy"
      />
    </noscript>
  )
}



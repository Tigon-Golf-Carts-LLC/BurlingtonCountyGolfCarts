// Background images for hero sections and inventory pages
export const backgroundImages = [
  'a-photograph-showcases-a-bright-and-mode_taHS_LZCQoSVtgai94NFSw_E75haSb8SWWoX3aOrdFocA_1755791885206.jpeg',
  'a-photograph-of-a-modern-golf-cart-deale_c65LsXZ4TqGFeTltEvDS3Q_E75haSb8SWWoX3aOrdFocA_1755791885207.jpeg',
  'a-photograph-of-a-modern-golf-cart-deale_UpioqYAGQMWAsF15Ya4Y5g_E75haSb8SWWoX3aOrdFocA_1755791885207.jpeg',
  'a-photograph-of-a-modern-golf-cart-deale_DcBlbL0LTYOhZeKKefqMfA_E75haSb8SWWoX3aOrdFocA_1755791885207.jpeg',
  'a-photograph-of-a-bright-and-airy-modern_xwmv839uTvm5ZbVRhLmJ8Q_kFODVGIxRyefmUtECadgJQ_1755791885208.jpeg',
  'a-photograph-of-a-modern-golf-cart-deale_PXhsdPWTQxaNj3yo676jVA_kFODVGIxRyefmUtECadgJQ_1755791885208.jpeg',
  'a-photograph-of-a-modern-golf-cart-deale_Li-X6ovxRwmzRFAVwQujIQ_kFODVGIxRyefmUtECadgJQ_1755791885208.jpeg',
  'a-photograph-of-a-modern-golf-cart-deale_1tUAYtPPSNazt3QKRUwQFQ_kFODVGIxRyefmUtECadgJQ_1755791885209.jpeg'
];

// Function to get a random background image
export const getRandomBackgroundImage = (): string => {
  const randomIndex = Math.floor(Math.random() * backgroundImages.length);
  return `/attached_assets/${backgroundImages[randomIndex]}`;
};

// Function to get a specific background image by index (for consistent page backgrounds)
export const getBackgroundImageByIndex = (index: number): string => {
  const imageIndex = index % backgroundImages.length;
  return `/attached_assets/${backgroundImages[imageIndex]}`;
};

// Function to get background image based on page path (for semi-random but consistent per page)
export const getBackgroundImageForPage = (pagePath: string): string => {
  // Create a simple hash from the page path to get consistent random image per page
  let hash = 0;
  for (let i = 0; i < pagePath.length; i++) {
    const char = pagePath.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  const index = Math.abs(hash) % backgroundImages.length;
  return `/attached_assets/${backgroundImages[index]}`;
};
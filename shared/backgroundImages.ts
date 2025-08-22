// Background images for hero sections and inventory pages
export const backgroundImages = [
  'a-photograph-of-a-modern-golf-cart-deale_qaGY6WOhQzSkn3XOKqIxaw_rgiTR7jMQMa4GFd5DuTnVQ_1755891433176.jpeg',
  'a-photograph-of-a-modern-golf-cart-deale_khWAgTwJT9mjR9u4PKDh1A_rgiTR7jMQMa4GFd5DuTnVQ_1755891433177.jpeg',
  'a-photograph-of-a-modern-golf-cart-deale_h7uzEKQQRJKm-6eL06FY9w_rgiTR7jMQMa4GFd5DuTnVQ_1755891433177.jpeg',
  'a-photograph-of-a-modern-golf-cart-deale_2DrBjDEURpOVRqSr9zhy9g_rgiTR7jMQMa4GFd5DuTnVQ_1755891433177.jpeg',
  'a-photograph-of-a-modern-brightly-lit-go_7Gb0ER58RUSbxCBhDAtP4w_1URZQjJrRZSrFFJNquB9Zw_1755891433178.jpeg',
  'a-photograph-of-a-modern-golf-cart-deale_3PHNbjaGRDuNGeyfesPxrg_1URZQjJrRZSrFFJNquB9Zw_1755891433178.jpeg',
  'a-photograph-of-a-modern-golf-cart-deale_0TFvLCujRICgxiHTI870EQ_1URZQjJrRZSrFFJNquB9Zw_1755891433178.jpeg'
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
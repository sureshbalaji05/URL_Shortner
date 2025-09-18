// Generate a random shortcode
export function generateShortcode(length = 5) {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let code = "";
  for (let i = 0; i < length; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

// Validate URLs
export function validateUrl(url) {
  try {
    const fullUrl = url.startsWith("http://") || url.startsWith("https://")
      ? url
      : "https://" + url;
    new URL(fullUrl); // Throws if invalid
    return true;
  } catch (e) {
    return false;
  }
}

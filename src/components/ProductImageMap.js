const imageFolder = '/product-images/';

function formatFileName(name) {
  return name.toLowerCase().replace(/\s+/g, '-') + '.jpg';
}

function normalizeKey(name) {
  return name.trim().toUpperCase();
}

const productImageMap = {
  [normalizeKey("LOGITECH F310 GAMEPAD")]: imageFolder + formatFileName("LOGITECH F310 GAMEPAD"),
  [normalizeKey("GLORIOUS GAMING PANDA MECHANICAL")]: imageFolder + formatFileName("GLORIOUS GAMING PANDA MECHANICAL"),
  [normalizeKey("LOGITECH G502 HERO HIGH PERFORMANCE GAMING MOUSE")]: imageFolder + formatFileName("LOGITECH G502 HERO HIGH PERFORMANCE GAMING MOUSE"),
  [normalizeKey("RAZER BASILISK X HYPERSPEED WIRELESS GAMING MOUSE")]: imageFolder + formatFileName("RAZER BASILISK X HYPERSPEED WIRELESS GAMING MOUSE"),
  [normalizeKey("LOGITECH F313 GAMEPAD")]: imageFolder + formatFileName("LOGITECH F313 GAMEPAD"),
};

export { normalizeKey };
export default productImageMap;

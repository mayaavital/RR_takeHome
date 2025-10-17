import { Dimensions, PixelRatio } from "react-native";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

// Base dimensions (iPhone 12/13/14 - 390x844)
const BASE_WIDTH = 390;
const BASE_HEIGHT = 844;

// Responsive width function
export const wp = (percentage) => {
  const value = (percentage * SCREEN_WIDTH) / 100;
  return Math.round(value);
};

// Responsive height function
export const hp = (percentage) => {
  const value = (percentage * SCREEN_HEIGHT) / 100;
  return Math.round(value);
};

// Responsive font size function
export const fp = (size) => {
  const scale = SCREEN_WIDTH / BASE_WIDTH;
  const newSize = size * scale;
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

// Responsive padding/margin function
export const rp = (size) => {
  const scale = SCREEN_WIDTH / BASE_WIDTH;
  return Math.round(size * scale);
};

// Get screen dimensions
export const getScreenDimensions = () => ({
  width: SCREEN_WIDTH,
  height: SCREEN_HEIGHT,
});

// Check if device is small screen
export const isSmallScreen = () => SCREEN_WIDTH < 375;

// Check if device is large screen
export const isLargeScreen = () => SCREEN_WIDTH > 414;

// Get responsive container padding
export const getContainerPadding = () => ({
  paddingHorizontal: wp(5), // 5% of screen width
  paddingVertical: hp(2), // 2% of screen height
});

// Get responsive card padding
export const getCardPadding = () => ({
  padding: rp(20),
  marginHorizontal: wp(5),
  marginVertical: hp(1),
});

// Get responsive button height
export const getButtonHeight = () => hp(6); // 6% of screen height

// Get responsive input height
export const getInputHeight = () => hp(5.5); // 5.5% of screen height

// Get responsive camera height
export const getCameraHeight = () => hp(30); // 30% of screen height

// Get responsive progress dot size
export const getProgressDotSize = () => rp(20);

// Get responsive icon size
export const getIconSize = () => rp(24);

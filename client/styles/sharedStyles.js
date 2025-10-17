import { StyleSheet } from "react-native";
import {
  wp,
  hp,
  fp,
  rp,
  getContainerPadding,
  getButtonHeight,
  getInputHeight,
  getCameraHeight,
  getProgressDotSize,
} from "../utils/responsive";

// Common Colors
export const colors = {
  primary: "#FFB800",
  secondary: "#333333",
  background: "#F5F5F5",
  white: "#FFFFFF",
  text: "#333333",
  textSecondary: "#666666",
  textLight: "#999999",
  border: "#E0E0E0",
  success: "#4CAF50",
  successLight: "#E8F5E8",
  successText: "#2E7D32",
  error: "#D32F2F",
  errorLight: "#FFEBEE",
  warning: "#800000",
  info: "#1976D2",
  infoLight: "#E3F2FD",
};

// Common Container Styles
export const containers = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: colors.background,
    ...getContainerPadding(),
  },
  content: {
    flex: 1,
    marginTop: hp(2.5),
    marginHorizontal: wp(5),
  },
  card: {
    backgroundColor: colors.white,
    padding: rp(20),
    borderRadius: rp(12),
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  cardSmall: {
    backgroundColor: colors.white,
    padding: rp(15),
    borderRadius: rp(8),
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  bottomContainer: {
    paddingHorizontal: wp(5),
    paddingBottom: hp(2.5),
    paddingTop: hp(2.5),
    backgroundColor: colors.white,
    margin: rp(10),
    borderRadius: rp(8),
  },
});

// Common Text Styles
export const text = StyleSheet.create({
  title: {
    fontSize: fp(28),
    fontWeight: "bold",
    color: colors.text,
    textAlign: "center",
    marginBottom: hp(3.5),
  },
  titleSmall: {
    fontSize: fp(24),
    fontWeight: "bold",
    color: colors.text,
    textAlign: "center",
    marginBottom: hp(2),
  },
  subtitle: {
    fontSize: fp(18),
    fontWeight: "600",
    color: colors.text,
    marginBottom: hp(1.8),
  },
  body: {
    fontSize: fp(16),
    color: colors.text,
    lineHeight: fp(22),
  },
  bodySecondary: {
    fontSize: fp(16),
    color: colors.textSecondary,
    lineHeight: fp(22),
  },
  label: {
    fontSize: fp(14),
    color: colors.textSecondary,
    marginBottom: rp(5),
  },
  labelSmall: {
    fontSize: fp(12),
    color: colors.textSecondary,
    marginBottom: rp(5),
  },
  value: {
    fontSize: fp(16),
    color: colors.text,
    fontWeight: "500",
    marginBottom: rp(5),
  },
  valueSmall: {
    fontSize: fp(12),
    color: colors.text,
    fontWeight: "600",
  },
  caption: {
    fontSize: fp(14),
    color: colors.textSecondary,
    fontWeight: "500",
  },
});

// Common Button Styles
export const buttons = StyleSheet.create({
  primary: {
    backgroundColor: colors.primary,
    paddingVertical: rp(15),
    borderRadius: rp(8),
    alignItems: "center",
    justifyContent: "center",
    height: getButtonHeight(),
  },
  primaryText: {
    color: colors.secondary,
    fontSize: fp(16),
    fontWeight: "600",
  },
  secondary: {
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: colors.border,
    paddingVertical: rp(15),
    borderRadius: rp(8),
    alignItems: "center",
    justifyContent: "center",
    height: getButtonHeight(),
  },
  secondaryText: {
    color: colors.text,
    fontSize: fp(16),
    fontWeight: "600",
  },
  success: {
    backgroundColor: colors.success,
    paddingVertical: rp(15),
    borderRadius: rp(8),
    alignItems: "center",
    justifyContent: "center",
    height: getButtonHeight(),
  },
  successText: {
    color: colors.white,
    fontSize: fp(16),
    fontWeight: "600",
  },
  danger: {
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: colors.error,
    paddingVertical: rp(15),
    borderRadius: rp(8),
    alignItems: "center",
    justifyContent: "center",
    height: getButtonHeight(),
  },
  dangerText: {
    color: colors.error,
    fontSize: fp(16),
    fontWeight: "600",
  },
  disabled: {
    opacity: 0.3,
    backgroundColor: colors.border,
  },
  disabledText: {
    opacity: 0.5,
    color: colors.textLight,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: rp(15),
  },
});

// Common Input Styles
export const inputs = StyleSheet.create({
  text: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: rp(8),
    paddingHorizontal: rp(15),
    paddingVertical: rp(12),
    fontSize: fp(16),
    backgroundColor: colors.white,
    height: getInputHeight(),
  },
  textWithButtons: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: rp(8),
    paddingHorizontal: rp(15),
    paddingVertical: rp(12),
    fontSize: fp(16),
    backgroundColor: colors.white,
    paddingRight: rp(80),
    height: getInputHeight(),
  },
  container: {
    position: "relative",
    marginBottom: hp(2.4),
  },
  button: {
    position: "absolute",
    right: rp(15),
    top: rp(12),
    padding: rp(5),
  },
  buttonSecondary: {
    position: "absolute",
    right: rp(50),
    top: rp(12),
    padding: rp(5),
  },
  buttonText: {
    fontSize: fp(16),
    color: colors.textSecondary,
  },
  cameraButton: {
    width: rp(50),
    height: rp(50),
    borderRadius: rp(8),
    backgroundColor: colors.secondary,
    justifyContent: "center",
    alignItems: "center",
  },
  cameraButtonText: {
    fontSize: fp(20),
    color: colors.white,
  },
});

// Common Progress Styles
export const progress = StyleSheet.create({
  container: {
    alignItems: "center",
    marginTop: hp(2.5),
  },
  title: {
    fontSize: fp(18),
    fontWeight: "600",
    color: colors.text,
    marginBottom: hp(1.8),
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: rp(15),
    marginBottom: hp(2.5),
  },
  dot: {
    width: getProgressDotSize(),
    height: getProgressDotSize(),
    borderRadius: getProgressDotSize() / 2,
    borderWidth: 2,
  },
  dotActive: {
    backgroundColor: colors.success,
    borderColor: colors.success,
  },
  dotInactive: {
    backgroundColor: "transparent",
    borderColor: colors.border,
  },
  bar: {
    height: rp(4),
    backgroundColor: colors.border,
    borderRadius: rp(2),
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    backgroundColor: colors.secondary,
    borderRadius: rp(2),
  },
  step: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: hp(2.4),
  },
  stepCircle: {
    width: rp(20),
    height: rp(20),
    borderRadius: rp(10),
    borderWidth: 2,
    borderColor: colors.border,
    marginRight: rp(15),
  },
  stepCircleActive: {
    backgroundColor: colors.secondary,
    borderColor: colors.secondary,
  },
  stepText: {
    fontSize: fp(16),
    color: colors.text,
    marginBottom: rp(5),
  },
});

// Common Camera Styles
export const camera = StyleSheet.create({
  container: {
    height: getCameraHeight(),
    borderRadius: rp(12),
    overflow: "hidden",
    marginBottom: hp(2.5),
  },
  placeholder: {
    height: getCameraHeight(),
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.border,
    borderRadius: rp(12),
    marginBottom: hp(2.5),
  },
  permissionButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: rp(20),
    paddingVertical: rp(10),
    borderRadius: rp(8),
    marginTop: rp(10),
  },
  permissionButtonText: {
    color: colors.secondary,
    fontSize: fp(16),
    fontWeight: "600",
  },
});

// Common Alert/Status Styles
export const alerts = StyleSheet.create({
  success: {
    backgroundColor: colors.successLight,
    padding: rp(15),
    borderRadius: rp(8),
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.success,
  },
  successText: {
    fontSize: fp(18),
    color: colors.successText,
    fontWeight: "600",
  },
  warning: {
    backgroundColor: colors.white,
    padding: rp(20),
    borderRadius: rp(12),
    marginBottom: hp(3.5),
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    borderWidth: 1,
    borderColor: colors.warning,
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    alignItems: "center",
  },
  warningText: {
    fontSize: fp(16),
    color: colors.warning,
    fontWeight: "bold",
  },
  info: {
    backgroundColor: colors.infoLight,
    padding: rp(15),
    borderRadius: rp(8),
    marginBottom: hp(2.5),
    borderLeftWidth: 4,
    borderLeftColor: colors.info,
  },
  infoText: {
    fontSize: fp(16),
    color: colors.info,
    lineHeight: fp(22),
  },
});

// Common Header Styles
export const headers = StyleSheet.create({
  main: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: wp(5),
    paddingTop: hp(1.2),
    paddingBottom: hp(2.4),
  },
  backButton: {
    padding: rp(5),
  },
  backButtonText: {
    fontSize: fp(16),
    color: colors.primary,
    fontWeight: "600",
  },
  title: {
    fontSize: fp(20),
    fontWeight: "bold",
    color: colors.text,
  },
  profileIcon: {
    width: rp(30),
    height: rp(30),
    borderRadius: rp(15),
    backgroundColor: colors.border,
    justifyContent: "center",
    alignItems: "center",
  },
  profileIconText: {
    fontSize: fp(16),
  },
  versionText: {
    fontSize: fp(14),
    color: colors.textSecondary,
    fontWeight: "500",
  },
});

// Common Layout Styles
export const layout = StyleSheet.create({
  center: {
    justifyContent: "center",
    alignItems: "center",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  column: {
    flexDirection: "column",
  },
  flex1: {
    flex: 1,
  },
  separator: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: hp(3.5),
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  separatorText: {
    marginHorizontal: rp(15),
    fontSize: fp(16),
    color: colors.textSecondary,
    fontWeight: "500",
  },
});

// Common Spacing
export const spacing = {
  xs: rp(5),
  sm: rp(10),
  md: rp(15),
  lg: rp(20),
  xl: rp(25),
  xxl: rp(30),
  // Height-based spacing
  hxs: hp(1),
  hsm: hp(2),
  hmd: hp(3),
  hlg: hp(4),
  hxl: hp(5),
  // Width-based spacing
  wxs: wp(2),
  wsm: wp(5),
  wmd: wp(10),
  wlg: wp(15),
  wxl: wp(20),
};

import { StyleSheet } from "react-native";
import { scale } from "react-native-size-matters";
import Colors from "./colors";
import FontFamily from "./fontFamily";

const FS = {
  xs: scale(12),
  sm: scale(14),
  md: scale(16),
  lg: scale(20),
  xl: scale(24),
  xxl: scale(26), // โลโก้/หัวเรื่องใหญ่
};

const Typography = StyleSheet.create({
  // Display (แบรนด์/หัวเรื่องเด่น)
  display_xxl_bold: {
    fontFamily: FontFamily.displayBold,
    fontSize: FS.xxl,
    lineHeight: FS.xxl + scale(6),
    color: Colors.textPrimary,
  },
  display_xl_bold: {
    fontFamily: FontFamily.displayBold,
    fontSize: FS.xl,
    lineHeight: FS.xl + scale(4),
    color: Colors.textPrimary,
  },
  display_lg_bold: {
    fontFamily: FontFamily.displayBold,
    fontSize: FS.lg,
    lineHeight: FS.lg + scale(4),
    color: Colors.textPrimary,
  },

  // Headline (หัวข้อส่วน)
  headline_xl_bold: {
    fontFamily: FontFamily.displayBold,
    fontSize: FS.xl,
    lineHeight: FS.xl + scale(4),
    color: Colors.textPrimary,
  },
  headline_lg_bold: {
    fontFamily: FontFamily.displayBold,
    fontSize: FS.lg,
    lineHeight: FS.lg + scale(4),
    color: Colors.textPrimary,
  },
  headline_md_bold: {
    fontFamily: FontFamily.displayBold,
    fontSize: FS.md,
    lineHeight: FS.md + scale(4),
    color: Colors.textPrimary,
  },
  headline_xl_medium: {
    fontFamily: FontFamily.uiMedium,
    fontSize: FS.xl,
    lineHeight: FS.xl + scale(4),
    color: Colors.textPrimary,
  },
  headline_xl_medium_priceWas: {
    fontFamily: FontFamily.uiMedium,
    fontSize: FS.xl,
    lineHeight: FS.xl + scale(4),
    textDecorationLine: "line-through",
    color: Colors.priceWas,
  },

  // Title (หัวข้อย่อย/ป้ายชื่อ)
  title_lg_bold: {
    fontFamily: FontFamily.uiBold,
    fontSize: FS.lg,
    color: Colors.textPrimary,
  },
  title_md_bold: {
    fontFamily: FontFamily.uiBold,
    fontSize: FS.md,
    color: Colors.textPrimary,
  },
  title_sm_medium: {
    fontFamily: FontFamily.uiMedium,
    fontSize: FS.sm,
    color: Colors.textPrimary,
  },

  // Body (เนื้อความ)
  body_lg: {
    fontFamily: FontFamily.uiRegular,
    fontSize: FS.lg,
    lineHeight: scale(24),
    color: Colors.textSecondary,
  },
  body_sm: {
    fontFamily: FontFamily.uiRegular,
    fontSize: FS.sm,
    lineHeight: scale(20),
    color: Colors.textSecondary,
  },
  body_xs: {
    fontFamily: FontFamily.uiRegular,
    fontSize: FS.xs,
    lineHeight: FS.xs + scale(4),
    color: Colors.textMuted,
  },

  // Label (ป้าย/ปุ่ม/ตัวรอง)
  label_md_bold: {
    fontFamily: FontFamily.uiBold,
    fontSize: FS.md,
    color: Colors.textPrimary,
  },
  label_sm_medium: {
    fontFamily: FontFamily.uiMedium,
    fontSize: FS.sm,
    color: Colors.textPrimary,
  },
  label_xs_medium: {
    fontFamily: FontFamily.uiMedium,
    fontSize: FS.xs,
    color: Colors.textPrimary,
  },
  label_sm_medium_salePill: {
    fontFamily: FontFamily.uiMedium,
    fontSize: FS.sm,
    color: Colors.saleText,
    backgroundColor: "#fee2e2",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
});

export default Typography;
export { FS };

import React from "react";
import { Text as RNText } from "react-native";
import Colors from "../utils/colors";
import Typography from "../utils/typography";

export default function TextCus({
  variant = "bodyMedium",
  colorName,
  style,
  children,
  ...rest
}) {
  const base = Typography[variant] || Typography.bodyMedium;
  const color = colorName ? { color: Colors[colorName] } : null;

  return (
    <RNText style={[base, color, style]} {...rest}>
      {children}
    </RNText>
  );
}

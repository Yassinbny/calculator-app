import { globalStyles } from "@/styles/global-styles";
import { Text, type TextProps } from "react-native";

interface ThemeTextProps extends TextProps {
  variant?: "h1" | "h2";
}

const ThemeText = ({ children, variant, ...props }: ThemeTextProps) => {
  return (
    <Text
      {...props}
      numberOfLines={1}
      adjustsFontSizeToFit
      style={[
        { color: "white", fontFamily: "SpaceMono" },
        variant === "h1" && globalStyles.mainResult,
        variant === "h2" && globalStyles.subResult,
      ]}
    >
      {children}
    </Text>
  );
};

export default ThemeText;

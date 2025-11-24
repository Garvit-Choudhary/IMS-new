import { Colors, Fonts } from "./theme";
import { Theme } from "@react-navigation/native";

// Recreate React Navigation's internal FontStyle type:
type ExactFontStyle = {
  fontFamily: string;
  fontWeight:
    | "normal"
    | "100"
    | "200"
    | "300"
    | "400"
    | "500"
    | "600"
    | "700"
    | "800"
    | "900"
    | "bold";
  fontStyle?: "normal" | "italic";
};

const regular: ExactFontStyle = {
  fontFamily: Fonts.sans,
  fontWeight: "400",
};

const medium: ExactFontStyle = {
  fontFamily: Fonts.sans,
  fontWeight: "500",
};

const bold: ExactFontStyle = {
  fontFamily: Fonts.sans,
  fontWeight: "700",
};

const heavy: ExactFontStyle = {
  fontFamily: Fonts.sans,
  fontWeight: "900",
};

export const LightNavigationTheme: Theme = {
  dark: false,
  colors: {
    primary: Colors.light.tint,
    background: Colors.light.background,
    card: "#ffffff",
    text: Colors.light.text,
    border: "#e5e7eb",
    notification: Colors.light.tint,
  },
  fonts: {
    regular,
    medium,
    bold,
    heavy,
  },
};

export const DarkNavigationTheme: Theme = {
  dark: true,
  colors: {
    primary: Colors.dark.tint,
    background: Colors.dark.background,
    card: "#1f1f1f",
    text: Colors.dark.text,
    border: "#2b2b2b",
    notification: Colors.dark.tint,
  },
  fonts: {
    regular,
    medium,
    bold,
    heavy,
  },
};

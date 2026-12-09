import { View, Image, StyleSheet } from "react-native";

export default function BackgroundImage({ source, style, children, resizeMode = "center" }) {
  return (
    <View style={[{ flex: 1 }, style]}>
      <Image
        source={source}
        style={StyleSheet.absoluteFill}
        resizeMode={resizeMode}
        pointerEvents="none"
      />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
    absoluteFill:
    {
        width: "100%",
        height: "100%",

        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    }

    
})
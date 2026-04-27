import { Canvas, Circle, useClock } from "@shopify/react-native-skia";
import React from "react";
import { StyleSheet, View } from "react-native";

export default function app() {
  return (
    <View style={styles.container}>
      <Canvas style={{ flex: 1 }}></Canvas>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
  },
  titlecontainer: {
    marginTop: 15,
    paddingVertical: 15,
  },
});

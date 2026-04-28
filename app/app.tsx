import { Canvas, Circle, useClock } from "@shopify/react-native-skia";
import React from "react";
import { StyleSheet, View } from "react-native";
import { CircleInterface } from "./type";
import { useSharedValue } from "react-native-reanimated";
import { RADIUS } from "./constants";


export default function app() {

  const circleObject: CircleInterface = {
    type:"Circle";
    id:0;
    x: useSharedValue(0);
    y: useSharedValue(0);
    r:RADIUS;
    ax:0;
    ay:0;
    vx:0;
    vy:0;
  }

  return (
    <View style={styles.container}>
      <Canvas style={{ flex: 1 }}>
        <Circle
        cx={circleObject.x}
        cy={circleObject.y}
        r={RADIUS}
        color={BALL_COLOR}
        />
      </Canvas>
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

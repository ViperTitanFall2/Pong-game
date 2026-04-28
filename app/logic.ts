import { CircleInterface } from "./type";
import { RADIUS } from "./constants";

export const createBouncingExample = (circleObject: CircleInterface) => {
  "worklet"
  circleObject.x.value: useSharedValue(0);
  circleObject.y: useSharedValue(0);
  circleObject.r:RADIUS;
  circleObject.ax:0;
  circleObject.ay:0;
  circleObject.vx:0;
  circleObject.vy:0;

}

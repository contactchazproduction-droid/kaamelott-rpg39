export { CLASSES } from "./classes";
export { RANDOM_EVENTS } from "./events";
export { COMBAT_ENNEMIS } from "./enemies";
import { SCENES_CH1 } from "./scenes-ch1";
import { SCENES_CH2 } from "./scenes-ch2";
import { SCENES_CH3 } from "./scenes-ch3";

export const SCENES = { ...SCENES_CH1, ...SCENES_CH2, ...SCENES_CH3 };

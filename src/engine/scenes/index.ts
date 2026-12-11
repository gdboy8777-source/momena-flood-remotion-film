import type { SceneDef, SceneId } from "../types";
import { teaStall } from "./teaStall";
import { courtyard } from "./courtyard";
import { ghat } from "./ghat";
import { bazaar } from "./bazaar";
import { flat } from "./flat";
import { rainyHome } from "./rainyHome";
import { street } from "./street";
import { lane } from "./lane";

const FILM_SCENES: Record<string, SceneDef> = {
  "flood-dawn": floodDawn,
  "storm-night": stormNight,
  "night-route": nightRoute,
  "night-canal": nightCanal,
  "school-roof": schoolRoof,
  "dawn-return": dawnReturn,
  paddy,
  "paddy-harvest": paddyHarvest,
  veranda,
  "momena-yard": momenaYard,
};

export const SCENES: Record<SceneId, SceneDef> = {
  ...FILM_SCENES,
  "tea-stall": teaStall,
  courtyard,
  ghat,
  bazaar,
  flat,
  "rainy-home": rainyHome,
  street,
  lane,
};

export const SCENE_LIST: SceneDef[] = Object.values(SCENES);

import { floodDawn, stormNight, nightRoute, nightCanal, schoolRoof, dawnReturn } from "../../film/scenesA";
import { paddy, paddyHarvest, veranda, momenaYard } from "../../film/scenesB";

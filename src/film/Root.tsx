import React from "react";
import { Composition } from "remotion";
import { Film, FILM_FRAMES } from "./Film";

export const RemotionRoot: React.FC = () => <Composition id="Momena" component={Film} durationInFrames={FILM_FRAMES} fps={30} width={1920} height={1080} />;

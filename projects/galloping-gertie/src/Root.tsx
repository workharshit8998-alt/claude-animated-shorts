import React from "react";
import { Composition } from "remotion";
import { GallopingGertieShort } from "./videos/GallopingGertie";
import { FPS, TOTAL_FRAMES, WIDTH, HEIGHT } from "./videos/story";
export const RemotionRoot: React.FC = () => <Composition id="GallopingGertieShort" component={GallopingGertieShort} durationInFrames={TOTAL_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />;

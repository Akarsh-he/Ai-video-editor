import React from 'react';
import { Composition } from 'remotion';
import { StudioSample } from './StudioSample';
import { EcommerceExplainer } from './EcommerceExplainer';
import { EcommerceExplainer9x16 } from './EcommerceExplainer9x16';
import { FPS, TOTAL_FRAMES } from './lib/timing';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="EcommerceExplainer9x16"
        component={EcommerceExplainer9x16}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="EcommerceExplainer"
        component={EcommerceExplainer}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="StudioSample"
        component={StudioSample}
        durationInFrames={60}
        fps={30}
        width={1280}
        height={720}
        defaultProps={{
          title: 'AI Video Editing Studio',
        }}
      />
    </>
  );
};

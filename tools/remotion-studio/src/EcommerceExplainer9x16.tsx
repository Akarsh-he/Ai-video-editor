import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { CUES, SCENES } from './lib/timing';
import { Scene1Hook9x16 } from './scenes9x16/Scene1Hook';
import { Scene2Frontend9x16 } from './scenes9x16/Scene2Frontend';
import { Scene3Backend9x16 } from './scenes9x16/Scene3Backend';
import { Scene4Database9x16 } from './scenes9x16/Scene4Database';
import { Scene5Payment9x16 } from './scenes9x16/Scene5Payment';
import { Scene6OrderProcessing9x16 } from './scenes9x16/Scene6OrderProcessing';
import { Scene7Outro9x16 } from './scenes9x16/Scene7Outro';

export const EcommerceExplainer9x16: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#030303' }}>
      <style>{`
        @font-face { font-family: 'StudioInter'; font-weight: 400; font-style: normal; src: url('${staticFile('fonts/inter-400.woff2')}') format('woff2'); }
        @font-face { font-family: 'StudioInter'; font-weight: 600; font-style: normal; src: url('${staticFile('fonts/inter-600.woff2')}') format('woff2'); }
        @font-face { font-family: 'StudioInter'; font-weight: 700; font-style: normal; src: url('${staticFile('fonts/inter-700.woff2')}') format('woff2'); }
        @font-face { font-family: 'StudioInter'; font-weight: 800; font-style: normal; src: url('${staticFile('fonts/inter-800.woff2')}') format('woff2'); }
        @font-face { font-family: 'StudioInter'; font-weight: 900; font-style: normal; src: url('${staticFile('fonts/inter-900.woff2')}') format('woff2'); }
      `}</style>

      {/* Primary English Voiceover (-16 LUFS) & Sidechain-Ducked BGM (-34.6 LUFS) */}
      <Audio src={staticFile('audio/voiceover.wav')} volume={1} />
      <Audio src={staticFile('audio/bgm_ducked.wav')} volume={1} />

      {/* Synced SFX */}
      <Sequence from={CUES.hookBuyNow} durationInFrames={20}>
        <Audio src={staticFile('audio/sfx/click.mp3')} volume={0.42} />
      </Sequence>
      <Sequence from={SCENES.frontend.start - 4} durationInFrames={24}>
        <Audio src={staticFile('audio/sfx/whoosh-short.mp3')} volume={0.22} />
      </Sequence>
      <Sequence from={CUES.feHtml} durationInFrames={16}>
        <Audio src={staticFile('audio/sfx/click-soft.mp3')} volume={0.32} />
      </Sequence>
      <Sequence from={CUES.feCss} durationInFrames={16}>
        <Audio src={staticFile('audio/sfx/click-soft.mp3')} volume={0.32} />
      </Sequence>
      <Sequence from={CUES.feJs} durationInFrames={16}>
        <Audio src={staticFile('audio/sfx/pop.mp3')} volume={0.30} />
      </Sequence>
      <Sequence from={SCENES.backend.start - 6} durationInFrames={24}>
        <Audio src={staticFile('audio/sfx/whoosh-short.mp3')} volume={0.26} />
      </Sequence>
      <Sequence from={CUES.beRequest} durationInFrames={24}>
        <Audio src={staticFile('audio/sfx/whoosh-short.mp3')} volume={0.22} />
      </Sequence>
      <Sequence from={CUES.beNode} durationInFrames={18}>
        <Audio src={staticFile('audio/sfx/ping.mp3')} volume={0.24} />
      </Sequence>
      <Sequence from={CUES.bePython} durationInFrames={18}>
        <Audio src={staticFile('audio/sfx/ping.mp3')} volume={0.24} />
      </Sequence>
      <Sequence from={CUES.beJava} durationInFrames={18}>
        <Audio src={staticFile('audio/sfx/ping.mp3')} volume={0.24} />
      </Sequence>
      <Sequence from={CUES.dbInStock} durationInFrames={16}>
        <Audio src={staticFile('audio/sfx/click-soft.mp3')} volume={0.28} />
      </Sequence>
      <Sequence from={CUES.dbPrice} durationInFrames={16}>
        <Audio src={staticFile('audio/sfx/click-soft.mp3')} volume={0.28} />
      </Sequence>
      <Sequence from={CUES.dbStoresOrder} durationInFrames={18}>
        <Audio src={staticFile('audio/sfx/pop.mp3')} volume={0.32} />
      </Sequence>
      <Sequence from={SCENES.payment.start} durationInFrames={22}>
        <Audio src={staticFile('audio/sfx/whoosh-short.mp3')} volume={0.24} />
      </Sequence>
      <Sequence from={CUES.paySuccessful - 4} durationInFrames={36}>
        <Audio src={staticFile('audio/sfx/chime.mp3')} volume={0.36} />
      </Sequence>
      <Sequence from={CUES.ordCreated} durationInFrames={18}>
        <Audio src={staticFile('audio/sfx/pop.mp3')} volume={0.28} />
      </Sequence>
      <Sequence from={CUES.ordInventory} durationInFrames={16}>
        <Audio src={staticFile('audio/sfx/click-soft.mp3')} volume={0.28} />
      </Sequence>
      <Sequence from={CUES.ordPackage} durationInFrames={22}>
        <Audio src={staticFile('audio/sfx/whoosh-short.mp3')} volume={0.22} />
      </Sequence>
      <Sequence from={CUES.outroEntireSystem} durationInFrames={32}>
        <Audio src={staticFile('audio/sfx/impact-bass-1.mp3')} volume={0.24} />
      </Sequence>

      {/* Vertical 9:16 Scenes */}
      <Sequence from={SCENES.hook.start} durationInFrames={SCENES.hook.end - SCENES.hook.start}>
        <Scene1Hook9x16 />
      </Sequence>
      <Sequence from={SCENES.frontend.start} durationInFrames={SCENES.frontend.end - SCENES.frontend.start}>
        <Scene2Frontend9x16 />
      </Sequence>
      <Sequence from={SCENES.backend.start} durationInFrames={SCENES.backend.end - SCENES.backend.start}>
        <Scene3Backend9x16 />
      </Sequence>
      <Sequence from={SCENES.database.start} durationInFrames={SCENES.database.end - SCENES.database.start}>
        <Scene4Database9x16 />
      </Sequence>
      <Sequence from={SCENES.payment.start} durationInFrames={SCENES.payment.end - SCENES.payment.start}>
        <Scene5Payment9x16 />
      </Sequence>
      <Sequence from={SCENES.order.start} durationInFrames={SCENES.order.end - SCENES.order.start}>
        <Scene6OrderProcessing9x16 />
      </Sequence>
      <Sequence from={SCENES.outro.start} durationInFrames={SCENES.outro.end - SCENES.outro.start}>
        <Scene7Outro9x16 />
      </Sequence>
    </AbsoluteFill>
  );
};

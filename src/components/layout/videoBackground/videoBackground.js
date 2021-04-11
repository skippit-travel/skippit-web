import React, { useEffect, useRef } from 'react';

import styled from 'styled-components';

const VideoSC = styled.video`
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
  z-index: -1;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
`;

// const OverlaySC = styled.div`
//   position: absolute;
//   width: 100%;
//   height: 100%;
//   background-color: #000;
//   opacity: 0.5;
// `;

const VideoBackground = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    videoRef.current.play();
  }, []);

  return (
    <>
      {/* <OverlaySC /> */}
      <VideoSC
        playsinline
        autoplay
        muted
        loop
        id="bgvid"
        ref={videoRef}
      >
        <source src="bgvideo.mp4" type="video/mp4" />
        <source src="bgvideo.webm" type="video/mp4" />
      </VideoSC>
    </>
  );
};

export default VideoBackground;

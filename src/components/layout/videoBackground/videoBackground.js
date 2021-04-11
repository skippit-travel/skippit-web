import React from 'react';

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

const VideoBackground = () => (
  <VideoSC
    playsinline
    autoplay
    muted
    loop
    id="bgvid"
  >
    <source src="bgvideo.mp4" type="video/mp4" />
  </VideoSC>
);

export default VideoBackground;

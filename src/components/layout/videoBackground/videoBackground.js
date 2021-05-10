import React, { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';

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

const ImageBg = styled.div`
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
  z-index: -1;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  background-image: url("/img/boat.jpg");
  background-position: center;
`;

const VideoBackground = ({
  video,
  image,
}) => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (video) {
      videoRef.current.play();
    }
  }, []);

  return (
    <>
      {video
      && (
      <VideoSC
        playsinline
        autoplay
        muted
        loop
        ref={videoRef}
      >
        <source src="bgvideo.mp4" type="video/mp4" />
        <source src="bgvideo.webm" type="video/mp4" />
      </VideoSC>
      )}
      {
        image && (
          <ImageBg />
        )
      }
    </>
  );
};

VideoBackground.propTypes = {
  video: PropTypes.bool,
  image: PropTypes.bool,
};

export default VideoBackground;

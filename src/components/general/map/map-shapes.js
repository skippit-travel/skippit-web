import PropTypes from 'prop-types';

export const MapContextShape = PropTypes.shape({
  initialized: PropTypes.bool.isRequired,
  google: PropTypes.object.isRequired,
  map: PropTypes.object.isRequired,
  infoWindow: PropTypes.object.isRequired,
});

export const MapConfigShape = PropTypes.shape({
  zoom: PropTypes.number,
  zoomControl: PropTypes.bool,
  disableDefaultUI: PropTypes.bool,
  disableDoubleClickZoom: PropTypes.bool,
  mapTypeControl: PropTypes.bool,
  streetViewControl: PropTypes.bool,
  fullscreenControl: PropTypes.bool,
  clickableIcons: PropTypes.bool,
  gestureHandling: PropTypes.string,
  draggableCursor: PropTypes.string,
});

export const MapPositionShape = PropTypes.shape({
  lat: PropTypes.number.isRequired,
  lng: PropTypes.number.isRequired,
});

export const MapEventShape = PropTypes.shape({
  name: PropTypes.string.isRequired,
  handler: PropTypes.func.isRequired,
});

export const UseGoogleMapReturnShape = PropTypes.shape({
  initialized: PropTypes.bool.isRequired,
  mapRef: PropTypes.object,
  google: PropTypes.object,
  map: PropTypes.object,
  infoWindow: PropTypes.object,
});

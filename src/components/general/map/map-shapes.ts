export type MapContextDef = {
  initialized: boolean;
  google: any;
  map: any;
  infoWindow: any;
};

export type MapConfigDef = {
  zoom?: number;
  zoomControl?: boolean;
  disableDefaultUI?: boolean;
  disableDoubleClickZoom?: boolean;
  mapTypeControl?: boolean;
  streetViewControl?: boolean;
  fullscreenControl?: boolean;
  clickableIcons?: boolean;
  gestureHandling?: string;
  draggableCursor?: string;
};

export type MapPositionDef = {
  lat: number;
  lng: number;
};

export type MapEventDef = {
  name: string;
  handler: () => void;
};

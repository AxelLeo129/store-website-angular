export interface MapMarker {
    position: google.maps.LatLngLiteral; // Asegura que siempre tenga un valor válido
    title: string;
    icon: string;
}

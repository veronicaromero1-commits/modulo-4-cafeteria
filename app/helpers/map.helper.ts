import { MapView, Marker, Position } from '@nativescript/google-maps';

export function setupMapWithMarker(
  mapView: MapView,
  lat = 25.2669,
  lng = -97.8169,
  title = 'Cafetería Modelo 3',
  snippet = 'Café de especialidad y pan dulce recién horneado'
): Marker {
  const marker = new Marker();
  marker.position = Position.positionFromLatLng(lat, lng);
  marker.title = title;
  marker.snippet = snippet;

  mapView.addMarker(marker);
  return marker;
}

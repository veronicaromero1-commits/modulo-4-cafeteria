import { EventData, fromObject, ImageSource, NavigatedData, Page } from '@nativescript/core';
import { MapView } from '@nativescript/google-maps';
import { initNotifications } from './services/notifications.service';
import { MediaShareService } from './services/media-share.service';
import { setupMapWithMarker } from './helpers/map.helper';

const mediaShare = new MediaShareService();

export function onNavigatingTo(args: NavigatedData) {
  const page = args.object as Page;
  const viewModel = fromObject({
    firebaseToken: 'Obteniendo token...',
    capturedPhoto: null as ImageSource | null,
    onShareText: () => {
      mediaShare.shareTextContent('¡Pasa a Cafetería Modelo 3 por un latte caliente y pan recién horneado!');
    },
    onShareImage: async () => {
      await mediaShare.shareImageContent('~/images/cafe-especial.png', 'Especialidad de Cafetería Modelo 3');
    },
    onTakePhoto: async () => {
      const photo = await mediaShare.takePhoto();
      if (photo) {
        viewModel.set('capturedPhoto', photo);
      }
    },
    onShareCapturedPhoto: () => {
      mediaShare.shareCapturedPhoto('Foto tomada en Cafetería Modelo 3');
    }
  });

  page.bindingContext = viewModel;

  initNotifications((token) => {
    viewModel.set('firebaseToken', token);
  });
}

export function onLoaded(args: EventData) {
  const page = args.object as Page;
  const mapContainer = page.getViewById('mapContainer') as any;
  if (mapContainer && !mapContainer.content) {
    const mapView = new MapView();
    mapView.on('mapReady', () => {
      setupMapWithMarker(mapView);
    });
    mapContainer.content = mapView;
  }
}

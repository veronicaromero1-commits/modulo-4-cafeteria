import { Camera, ImageAsset } from '@nativescript/camera';
import { ImageSource } from '@nativescript/core';
import * as SocialShare from '@nativescript/social-share';

export class MediaShareService {
  private lastCapturedPhoto: ImageSource | null = null;

  // 3. Compartir texto (recomendación o menú de la cafetería)
  shareTextContent(text = '¡Hoy en la cafetería tenemos latte artesanal y pan dulce recién horneado!'): void {
    SocialShare.shareText(text);
  }

  // 4. Compartir imagen (foto de bebida o postre)
  async shareImageContent(
    imagePathOrUrl = '~/images/cafe-especial.png',
    description = 'Especialidad de la casa en nuestra cafetería'
  ): Promise<void> {
    const imageSource = await ImageSource.fromFileOrResource(imagePathOrUrl);
    SocialShare.shareImage(imageSource, description);
  }

  // 5. Tomar fotografía con la cámara del dispositivo
  async takePhoto(): Promise<ImageSource | null> {
    await Camera.requestPermissions();

    const asset: ImageAsset | null = await Camera.takePicture({
      width: 1080,
      height: 1080,
      keepAspectRatio: true,
      saveToGallery: false
    });

    if (!asset) {
      return null;
    }

    const photo = await ImageSource.fromAsset(asset);
    this.lastCapturedPhoto = photo;
    return photo;
  }

  // 6. Compartir la foto tomada por la cámara usando social-share
  shareCapturedPhoto(description = 'Foto tomada en la cafetería'): void {
    if (!this.lastCapturedPhoto) {
      console.warn('Primero toma una foto con la cámara antes de compartirla.');
      return;
    }
    SocialShare.shareImage(this.lastCapturedPhoto, description);
  }
}

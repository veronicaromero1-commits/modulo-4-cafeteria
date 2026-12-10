import { messaging } from '@nativescript/firebase-messaging';
import { Toasty } from '@triniwiz/nativescript-toasty';

export async function initNotifications(onToken?: (token: string) => void): Promise<string | null> {
  try {
    await messaging().requestPermission();

    const token = await messaging().getToken();
    console.log('=== TOKEN FIREBASE CAFETERÍA ===', token);

    if (onToken) {
      onToken(token);
    }

    // Muestra un Toast al recibir notificaciones (ej. promo del día o pedido listo)
    messaging().onMessage((message) => {
      const title = message.notification?.title ?? 'Cafetería';
      const body = message.notification?.body ?? 'Tienes una nueva notificación';
      const toast = new Toasty({ text: `${title}: ${body}` });
      toast.show();
    });

    return token;
  } catch (error) {
    console.error('Error al inicializar Firebase Messaging:', error);
    return null;
  }
}

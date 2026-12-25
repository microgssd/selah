package app.selah;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;

/** Shared pieces for notifications. */
final class Notes {
  static final String REMIND = "remind", PLAY = "play";
  static NotificationManager of(Context c) { return (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE); }
  static void channels(Context c) {
    of(c).createNotificationChannel(new NotificationChannel(REMIND, c.getString(R.string.ch_remind), NotificationManager.IMPORTANCE_HIGH));
    NotificationChannel p = new NotificationChannel(PLAY, c.getString(R.string.ch_play), NotificationManager.IMPORTANCE_LOW);
    p.setShowBadge(false);
    of(c).createNotificationChannel(p);
  }
  static PendingIntent open(Context c, int code, String href) {
    Intent i = new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
    if (href != null) i.putExtra("href", href);
    return PendingIntent.getActivity(c, code, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
  }
}

package app.selah;

import android.app.Notification;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.graphics.drawable.Icon;
import android.media.session.MediaSession;
import android.media.session.PlaybackState;
import android.media.MediaMetadata;
import android.os.Build;
import android.os.IBinder;
import android.os.PowerManager;

/** Keeps a prayer or a sleep story playing with the screen off, and puts it on the lock screen. */
public class PlayService extends Service {
  private MediaSession session;
  private PowerManager.WakeLock awake;

  static void show(Context c, String title, boolean on) {
    Intent i = new Intent(c, PlayService.class).putExtra("title", title).putExtra("on", on);
    try { if (on) c.startForegroundService(i); else c.startService(i); } catch (IllegalStateException ignored) {} // the app is in the background and already playing
  }
  @Override public void onCreate() {
    session = new MediaSession(this, "Selah");
    session.setCallback(new MediaSession.Callback() {
      @Override public void onPlay() { tell("selah:toggle"); }
      @Override public void onPause() { tell("selah:toggle"); }
      @Override public void onStop() { tell("selah:stop"); }
    });
    session.setActive(true);
    awake = ((PowerManager) getSystemService(POWER_SERVICE)).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "selah:play");
    awake.setReferenceCounted(false);
  }
  private static void tell(String event) { if (MainActivity.now != null) MainActivity.now.send(event, "null"); }
  @Override public int onStartCommand(Intent i, int flags, int id) {
    String act = i == null ? null : i.getAction();
    if ("toggle".equals(act)) { tell("selah:toggle"); return START_NOT_STICKY; }
    if ("stop".equals(act)) { tell("selah:stop"); stopSelf(); return START_NOT_STICKY; }
    String title = i == null || i.getStringExtra("title") == null ? "Selah" : i.getStringExtra("title");
    boolean on = i != null && i.getBooleanExtra("on", false);
    session.setMetadata(new MediaMetadata.Builder().putString(MediaMetadata.METADATA_KEY_TITLE, title).putString(MediaMetadata.METADATA_KEY_ARTIST, "Selah").build());
    session.setPlaybackState(new PlaybackState.Builder().setActions(PlaybackState.ACTION_PLAY | PlaybackState.ACTION_PAUSE | PlaybackState.ACTION_STOP | PlaybackState.ACTION_PLAY_PAUSE).setState(on ? PlaybackState.STATE_PLAYING : PlaybackState.STATE_PAUSED, PlaybackState.PLAYBACK_POSITION_UNKNOWN, on ? 1f : 0f).build());
    Notification n = new Notification.Builder(this, Notes.PLAY).setSmallIcon(R.drawable.ic_note).setColor(getColor(R.color.red)).setContentTitle(title).setContentText("Selah").setOngoing(on).setVisibility(Notification.VISIBILITY_PUBLIC)
        .setContentIntent(Notes.open(this, 2, null))
        .addAction(button(on ? android.R.drawable.ic_media_pause : android.R.drawable.ic_media_play, on ? "Pause" : "Play", "toggle", 3))
        .addAction(button(android.R.drawable.ic_menu_close_clear_cancel, "Stop", "stop", 4))
        .setStyle(new Notification.MediaStyle().setMediaSession(session.getSessionToken()).setShowActionsInCompactView(0, 1)).build();
    if (Build.VERSION.SDK_INT >= 29) startForeground(7, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK); else startForeground(7, n);
    if (on) awake.acquire(3 * 60 * 60 * 1000L); else { awake.release(); stopForeground(STOP_FOREGROUND_DETACH); }
    return START_NOT_STICKY;
  }
  private Notification.Action button(int icon, String word, String act, int code) {
    return new Notification.Action.Builder(Icon.createWithResource(this, icon), word, PendingIntent.getService(this, code, new Intent(this, PlayService.class).setAction(act), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE)).build();
  }
  @Override public void onDestroy() { awake.release(); session.release(); Notes.of(this).cancel(7); }
  @Override public IBinder onBind(Intent i) { return null; }
}

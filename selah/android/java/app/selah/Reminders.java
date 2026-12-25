package app.selah;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import java.util.ArrayList;
import java.util.List;
import java.util.TimeZone;
import org.json.JSONArray;
import org.json.JSONObject;

/** One alarm at a time: when it rings, show what is due and set the next. It comes back after a restart. */
public class Reminders extends BroadcastReceiver {
  private static final long LATE = 2 * 60 * 60 * 1000L; // a reminder more than two hours late is dropped

  static void save(Context c, String json) {
    try { new JSONArray(json); } catch (Exception e) { return; }
    prefs(c).edit().putString("list", json).putLong("last", System.currentTimeMillis()).apply();
    set(c);
  }
  private static SharedPreferences prefs(Context c) { return c.getSharedPreferences("selah", 0); }
  private static List<Schedule.Item> list(Context c) {
    List<Schedule.Item> out = new ArrayList<>();
    try {
      JSONArray a = new JSONArray(prefs(c).getString("list", "[]"));
      for (int i = 0; i < a.length(); i++) {
        JSONObject o = a.getJSONObject(i);
        String at = o.getString("at");
        boolean[] days = null;
        JSONArray d = o.optJSONArray("days");
        if (d != null && d.length() > 0) { days = new boolean[7]; for (int k = 0; k < d.length(); k++) days[d.getInt(k)] = true; }
        out.add(new Schedule.Item(o.getString("id"), Integer.parseInt(at.substring(0, 2)), Integer.parseInt(at.substring(3, 5)), days, o.has("date") ? o.getString("date") : null, o.getString("title"), o.getString("body"), o.getString("href")));
      }
    } catch (Exception ignored) {}
    return out;
  }
  private static void set(Context c) {
    AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
    PendingIntent p = PendingIntent.getBroadcast(c, 1, new Intent(c, Reminders.class).setAction("app.selah.RING"), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    long t = Schedule.next(list(c), System.currentTimeMillis(), TimeZone.getDefault());
    if (t == Long.MAX_VALUE) am.cancel(p); else am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t, p);
  }
  @Override public void onReceive(Context c, Intent i) {
    long now = System.currentTimeMillis(), last = Math.max(prefs(c).getLong("last", now), now - LATE);
    Notes.channels(c);
    for (Schedule.Item x : Schedule.due(list(c), last, now, TimeZone.getDefault())) {
      Notification n = new Notification.Builder(c, Notes.REMIND).setSmallIcon(R.drawable.ic_note).setColor(c.getColor(R.color.red)).setContentTitle(x.title).setContentText(x.body)
          .setStyle(new Notification.BigTextStyle().bigText(x.body)).setAutoCancel(true).setCategory(Notification.CATEGORY_REMINDER).setContentIntent(Notes.open(c, x.id.hashCode(), x.href)).build();
      Notes.of(c).notify(x.id.hashCode(), n);
    }
    prefs(c).edit().putLong("last", now).apply();
    set(c);
  }
}

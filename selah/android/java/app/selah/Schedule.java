package app.selah;

import java.util.ArrayList;
import java.util.Calendar;
import java.util.List;
import java.util.TimeZone;

/** When is each reminder due? Plain Java with no Android in it, so it can be tested on any computer. */
final class Schedule {
  static final class Item {
    String id, title, body, href, date; // date: "2027-01-05" for once, or null for every week
    int hour, minute;
    boolean[] days; // Sunday first, or null for every day
    Item(String id, int hour, int minute, boolean[] days, String date, String title, String body, String href) { this.id = id; this.hour = hour; this.minute = minute; this.days = days; this.date = date; this.title = title; this.body = body; this.href = href; }
    /** The first time after `from`, or Long.MAX_VALUE when there is none. */
    long next(long from, TimeZone zone) {
      Calendar c = Calendar.getInstance(zone);
      if (date != null) {
        c.clear();
        c.set(Integer.parseInt(date.substring(0, 4)), Integer.parseInt(date.substring(5, 7)) - 1, Integer.parseInt(date.substring(8, 10)), hour, minute, 0);
        return c.getTimeInMillis() > from ? c.getTimeInMillis() : Long.MAX_VALUE;
      }
      c.setTimeInMillis(from);
      c.set(Calendar.HOUR_OF_DAY, hour); c.set(Calendar.MINUTE, minute); c.set(Calendar.SECOND, 0); c.set(Calendar.MILLISECOND, 0);
      for (int i = 0; i < 9; i++) {
        if (c.getTimeInMillis() > from && (days == null || days[c.get(Calendar.DAY_OF_WEEK) - 1])) return c.getTimeInMillis();
        c.add(Calendar.DAY_OF_MONTH, 1);
        c.set(Calendar.HOUR_OF_DAY, hour); c.set(Calendar.MINUTE, minute); // the clocks may have changed overnight
      }
      return Long.MAX_VALUE;
    }
  }
  static long next(List<Item> all, long from, TimeZone zone) { long t = Long.MAX_VALUE; for (Item i : all) t = Math.min(t, i.next(from, zone)); return t; }
  /** Everything due after `last` and up to `now`. */
  static List<Item> due(List<Item> all, long last, long now, TimeZone zone) { List<Item> out = new ArrayList<>(); for (Item i : all) if (i.next(last, zone) <= now) out.add(i); return out; }
}

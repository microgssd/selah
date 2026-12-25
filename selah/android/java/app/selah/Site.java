package app.selah;

import android.content.Context;
import java.io.InputStream;
import java.util.Scanner;

/** The live site's address, written into the app when it is built. */
final class Site {
  static final String LOCAL = "https://localhost";
  static String read(Context c) {
    try (InputStream in = c.getAssets().open("site.txt"); Scanner s = new Scanner(in, "UTF-8")) {
      String x = s.hasNextLine() ? s.nextLine().trim() : "";
      return x.matches("https://[A-Za-z0-9.-]+(:\\d+)?") ? x : LOCAL;
    } catch (Exception e) { return LOCAL; }
  }
}

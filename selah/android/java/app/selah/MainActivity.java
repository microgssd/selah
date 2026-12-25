package app.selah;

import android.Manifest;
import android.app.Activity;
import android.app.NotificationManager;
import android.content.ActivityNotFoundException;
import android.content.ContentValues;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.provider.Settings;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.util.Base64;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.MimeTypeMap;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.Locale;
import org.json.JSONObject;

/**
 * Shows Selah's own pages, which are inside the app, at the address of the live site.
 * Sharing one address means sign-in, saved progress and members' recordings work exactly as they do in a browser.
 */
public class MainActivity extends Activity {
  static MainActivity now;
  private WebView web;
  private String site; // such as https://selah.example, or https://localhost when the app was built without one
  private TextToSpeech tts;
  private boolean ttsReady, pageReady;
  private String pending; // a script to run once the page is up

  @Override protected void onCreate(Bundle state) {
    super.onCreate(state);
    now = this;
    site = Site.read(this);
    Notes.channels(this);
    FrameLayout frame = new FrameLayout(this);
    web = new WebView(this);
    web.setBackgroundColor(Color.TRANSPARENT);
    frame.addView(web, new FrameLayout.LayoutParams(-1, -1));
    setContentView(frame);
    if (Build.VERSION.SDK_INT >= 30) getWindow().setDecorFitsSystemWindows(false);
    else getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR);
    frame.setOnApplyWindowInsetsListener((v, in) -> { insets(in); return in; });

    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setAllowFileAccess(false);
    s.setAllowContentAccess(false);
    s.setSupportMultipleWindows(false);
    s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
    s.setUserAgentString(s.getUserAgentString() + " SelahApp/" + version());
    web.setWebViewClient(new Pages());
    web.addJavascriptInterface(new Bridge(), "SelahNative");
    if (state != null) web.restoreState(state); else web.loadUrl(site + "/_app/index.html" + start(getIntent()));
    if (Build.VERSION.SDK_INT >= 33) getOnBackInvokedDispatcher().registerOnBackInvokedCallback(0, this::back);
    tts = new TextToSpeech(getApplicationContext(), ok -> {
      ttsReady = ok == TextToSpeech.SUCCESS;
      if (ttsReady) { tts.setLanguage(Locale.US); tts.setSpeechRate(0.92f); }
    });
    tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
      @Override public void onStart(String id) {}
      @Override public void onDone(String id) { send("selah:spoken", JSONObject.quote(id)); }
      @Override public void onError(String id) { send("selah:spoken", JSONObject.quote(id)); }
    });
    if (state == null) take(getIntent());
  }

  /** Tells the page how much room the status and navigation bars need. The keyboard shrinks the page itself. */
  private int top, bottom;
  private void insets(WindowInsets in) {
    int keys = 0;
    if (Build.VERSION.SDK_INT >= 30) {
      Insets b = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
      keys = in.getInsets(WindowInsets.Type.ime()).bottom; top = b.top; bottom = b.bottom;
    } else {
      top = in.getSystemWindowInsetTop(); bottom = in.getStableInsetBottom();
      keys = in.getSystemWindowInsetBottom() > bottom ? in.getSystemWindowInsetBottom() : 0;
    }
    FrameLayout.LayoutParams p = (FrameLayout.LayoutParams) web.getLayoutParams();
    if (p.bottomMargin != keys) { p.bottomMargin = keys; web.setLayoutParams(p); }
    if (keys > 0) bottom = 0;
    paintInsets();
  }
  private void paintInsets() {
    float d = getResources().getDisplayMetrics().density;
    run("(function(s){s.setProperty('--inset-top','" + Math.round(top / d) + "px');s.setProperty('--inset-bottom','" + Math.round(bottom / d) + "px')})(document.documentElement.style)");
  }

  void run(String js) { runOnUiThread(() -> { if (web != null) web.evaluateJavascript(js, null); }); }
  /** Sends the page an event. Events that arrive while it is still loading wait for it. */
  void send(String name, String json) {
    String js = "window.dispatchEvent(new CustomEvent(" + JSONObject.quote(name) + ",{detail:" + json + "}))";
    runOnUiThread(() -> { if (pageReady) run(js); else pending = js; });
  }
  private String start(Intent i) { String h = i.getStringExtra("href"); return h != null && h.matches("/[\\w/-]*") && h.length() > 1 ? "#" + h.substring(1).replace("/", "--") : ""; }
  private void take(Intent i) {
    Uri u = i.getData();
    if (u == null || !"selah".equals(u.getScheme()) || !"signin".equals(u.getHost())) return;
    try { send("selah:pass", new JSONObject().put("token", u.getQueryParameter("token")).put("state", u.getQueryParameter("state")).toString()); } catch (Exception ignored) {}
    i.setData(null);
  }
  @Override protected void onNewIntent(Intent i) {
    super.onNewIntent(i);
    setIntent(i);
    take(i);
    if (i.getStringExtra("href") != null) send("selah:open", JSONObject.quote(i.getStringExtra("href")));
  }
  private void back() { if (web.canGoBack()) web.goBack(); else moveTaskToBack(true); } // keeps a prayer playing
  @Override public void onBackPressed() { back(); }
  @Override protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); web.saveState(b); }
  @Override protected void onResume() { super.onResume(); send("selah:perm", "null"); android.webkit.CookieManager.getInstance().flush(); }
  @Override protected void onPause() { super.onPause(); android.webkit.CookieManager.getInstance().flush(); }
  @Override protected void onDestroy() {
    if (now == this) now = null;
    stopService(new Intent(this, PlayService.class));
    if (tts != null) tts.shutdown();
    if (web != null) { web.destroy(); web = null; }
    super.onDestroy();
  }
  @Override public void onRequestPermissionsResult(int code, String[] names, int[] got) { send("selah:perm", "null"); }
  private String version() { try { return getPackageManager().getPackageInfo(getPackageName(), 0).versionName; } catch (Exception e) { return "1"; } }

  private void open(Uri u) {
    try { startActivity(new Intent(Intent.ACTION_VIEW, u).addCategory(Intent.CATEGORY_BROWSABLE)); }
    catch (ActivityNotFoundException e) { Toast.makeText(this, "There is no app that can open this.", Toast.LENGTH_SHORT).show(); }
  }

  /** Serves /_app/ from inside the app, and lets only the site's own addresses open here. */
  private class Pages extends WebViewClient {
    @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
      Uri u = r.getUrl();
      if (!(u.getScheme() + "://" + u.getEncodedAuthority()).equals(site)) return null;
      String p = u.getPath();
      if (p == null || !p.startsWith("/_app/") || p.contains("..")) return Site.LOCAL.equals(site) ? answer(404, "Not Found", "text/plain", new ByteArrayInputStream(new byte[0])) : null;
      try {
        InputStream in = getAssets().open(p.substring(1), android.content.res.AssetManager.ACCESS_STREAMING);
        String ext = p.substring(p.lastIndexOf('.') + 1), type = "js".equals(ext) ? "text/javascript" : "json".equals(ext) ? "application/json" : "woff2".equals(ext) ? "font/woff2" : "webp".equals(ext) ? "image/webp" : MimeTypeMap.getSingleton().getMimeTypeFromExtension(ext);
        return answer(200, "OK", type == null ? "application/octet-stream" : type, in);
      } catch (IOException e) {
        return answer(404, "Not Found", "text/plain", new ByteArrayInputStream("Not found".getBytes(StandardCharsets.UTF_8)));
      }
    }
    private WebResourceResponse answer(int code, String word, String type, InputStream in) {
      java.util.Map<String, String> h = new java.util.HashMap<>();
      h.put("Cache-Control", "no-cache");
      return new WebResourceResponse(type, type.startsWith("text/") || type.endsWith("json") ? "utf-8" : null, code, word, h, in);
    }
    @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
      Uri u = r.getUrl();
      if (!r.isForMainFrame()) return false; // the payment window is a frame
      if ((u.getScheme() + "://" + u.getEncodedAuthority()).equals(site) && String.valueOf(u.getPath()).startsWith("/_app/")) return false;
      String s = u.getScheme();
      if ("https".equals(s) || "mailto".equals(s) || "tel".equals(s) || "sms".equals(s)) open(u);
      return true;
    }
    @Override public void onPageFinished(WebView v, String url) {
      paintInsets();
      v.postDelayed(() -> { pageReady = true; if (pending != null) { run(pending); pending = null; } }, 700);
    }
    @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { recreate(); return true; }
  }

  /** What the pages may ask the phone to do. Only Selah's own pages are ever loaded here. */
  private class Bridge {
    @JavascriptInterface public void open(String url) { Uri u = Uri.parse(url); if ("https".equals(u.getScheme())) runOnUiThread(() -> MainActivity.this.open(u)); }
    @JavascriptInterface public boolean canNotify() { return ((NotificationManager) getSystemService(NOTIFICATION_SERVICE)).areNotificationsEnabled(); }
    @JavascriptInterface public void askNotify() {
      runOnUiThread(() -> {
        if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
          android.content.SharedPreferences p = getSharedPreferences("selah", 0);
          // Android shows its question at most twice. After that, open the settings page instead.
          if (!p.getBoolean("asked", false) || shouldShowRequestPermissionRationale(Manifest.permission.POST_NOTIFICATIONS)) { p.edit().putBoolean("asked", true).apply(); requestPermissions(new String[] {Manifest.permission.POST_NOTIFICATIONS}, 1); return; }
        }
        if (!canNotify()) startActivity(new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, getPackageName()));
      });
    }
    @JavascriptInterface public void schedule(String json) { Reminders.save(MainActivity.this, json); }
    @JavascriptInterface public void playing(String title, boolean on) { runOnUiThread(() -> PlayService.show(MainActivity.this, title, on)); }
    @JavascriptInterface public void quiet() { runOnUiThread(() -> stopService(new Intent(MainActivity.this, PlayService.class))); }
    @JavascriptInterface public boolean speak(String text, String id) { return ttsReady && tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, id) == TextToSpeech.SUCCESS; }
    @JavascriptInterface public void hush() { if (ttsReady) tts.stop(); }
    @JavascriptInterface public void save(String name, String mime, String data) {
      String clean = name.replaceAll("[^\\w .()-]", "_");
      String msg;
      try {
        byte[] b = Base64.decode(data, Base64.DEFAULT);
        if (Build.VERSION.SDK_INT >= 29) {
          ContentValues v = new ContentValues();
          v.put(MediaStore.MediaColumns.DISPLAY_NAME, clean);
          v.put(MediaStore.MediaColumns.MIME_TYPE, mime);
          v.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/Selah");
          Uri u = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, v);
          try (OutputStream o = getContentResolver().openOutputStream(u)) { o.write(b); }
          msg = "Saved in Downloads";
          // Show the file at once: a picture in the gallery, a reminder file in the calendar, a PDF in its reader.
          Intent i = new Intent(Intent.ACTION_VIEW).setDataAndType(u, mime).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
          runOnUiThread(() -> { try { startActivity(i); } catch (ActivityNotFoundException ignored) {} });
        } else {
          File dir = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
          try (FileOutputStream o = new FileOutputStream(new File(dir, clean))) { o.write(b); }
          msg = "Saved in Selah’s own folder";
        }
      } catch (Exception e) { msg = "The file could not be saved"; }
      String say = msg;
      runOnUiThread(() -> Toast.makeText(MainActivity.this, say, Toast.LENGTH_LONG).show());
    }
  }
}

package org.khizana.host;
import android.app.Activity; import android.appwidget.*; import android.content.*; import android.graphics.*; import android.graphics.drawable.*; import android.os.*; import android.util.*; import android.view.*; import android.widget.*;
import java.util.*;
/** A home screen of the lab's own: shows the widgets it is told of (`w`: «AdiyaWidget:338x158,…»), at those sizes, and says where each stands. */
public class Host extends Activity {
  AppWidgetHost host; final Map<Integer, FrameLayout.LayoutParams> stand = new LinkedHashMap<>();
  protected void onCreate(Bundle b) {
    super.onCreate(b);
    host = new AppWidgetHost(this, 77);
    String w = getIntent().getStringExtra("w"), pkg = getIntent().getStringExtra("pkg");
    if (getIntent().getBooleanExtra("fresh", true)) host.deleteHost();
    host = new AppWidgetHost(this, 77);
    AppWidgetManager m = AppWidgetManager.getInstance(this); float d = getResources().getDisplayMetrics().density;
    FrameLayout all = new FrameLayout(this); all.setBackground(new GradientDrawable(GradientDrawable.Orientation.TL_BR, new int[] { 0xff8fb0c4, 0xffd9c7ae, 0xff6d7f6a }));
    int y = 40, x = 12, row = 0, wide = (int) (getResources().getDisplayMetrics().widthPixels / d);
    for (String one : w.split(",")) {
      String[] p = one.split("[:x]"); int ww = Integer.parseInt(p[1]), hh = Integer.parseInt(p[2]);
      if (x + ww > wide) { x = 12; y += row + 14; row = 0; }
      int id = host.allocateAppWidgetId(); ComponentName c = new ComponentName(pkg, "org.khizanalibrary.app.android." + p[0]);
      Bundle o = new Bundle(); o.putInt("appWidgetMinWidth", ww); o.putInt("appWidgetMaxWidth", ww); o.putInt("appWidgetMinHeight", hh); o.putInt("appWidgetMaxHeight", hh);
      if (Build.VERSION.SDK_INT >= 31) o.putParcelableArrayList("appWidgetSizes", new ArrayList<>(List.of(new SizeF(ww, hh))));
      boolean ok = m.bindAppWidgetIdIfAllowed(id, c, o); Log.i("KZHOST", one + " bound " + ok);
      if (!ok) continue;
      AppWidgetHostView v = host.createView(getApplicationContext(), id, m.getAppWidgetInfo(id)); v.setPadding(0, 0, 0, 0);
      FrameLayout.LayoutParams l = new FrameLayout.LayoutParams((int) (ww * d), (int) (hh * d)); l.leftMargin = (int) (x * d); l.topMargin = (int) (y * d); l.gravity = Gravity.TOP | Gravity.LEFT; all.addView(v, l); stand.put(id, l);
      Log.i("KZHOST", "at " + one + " " + l.leftMargin + " " + l.topMargin + " " + l.width + " " + l.height);
      x += ww + 12; row = Math.max(row, hh);
    }
    setContentView(all); host.startListening();
  }
  /** The phone's dark mode turned on or off: the same widgets shown again from what the system keeps of them, as a home screen does; Khizana is not asked. */
  public void onConfigurationChanged(android.content.res.Configuration c) {
    super.onConfigurationChanged(c);
    boolean dark = (c.uiMode & 0x30) == 0x20; FrameLayout all = new FrameLayout(this);
    all.setBackground(new GradientDrawable(GradientDrawable.Orientation.TL_BR, dark ? new int[] { 0xff1b2530, 0xff2d2a33, 0xff10161a } : new int[] { 0xff8fb0c4, 0xffd9c7ae, 0xff6d7f6a }));
    AppWidgetManager m = AppWidgetManager.getInstance(this);
    for (Map.Entry<Integer, FrameLayout.LayoutParams> e : stand.entrySet()) { AppWidgetHostView v = host.createView(getApplicationContext(), e.getKey(), m.getAppWidgetInfo(e.getKey())); v.setPadding(0, 0, 0, 0); all.addView(v, new FrameLayout.LayoutParams(e.getValue())); }
    setContentView(all); Log.i("KZHOST", "the phone is " + (dark ? "dark" : "light"));
  }
  protected void onDestroy() { super.onDestroy(); try { host.stopListening(); } catch (Exception e) { } }
}

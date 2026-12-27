package app.loto.analysis;

import android.animation.ValueAnimator;
import android.content.Context;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.view.Gravity;
import android.view.MotionEvent;
import android.view.ViewConfiguration;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;

/**
 * Nova's switch: one track on the ground (#171717), its corners 16 dp round, no line round it; behind the chosen word a
 * lighter piece (#2C2C2C, 6 dp corners, 4 dp inside the track) that slides to the next choice in 320 ms, the word in
 * clay at the same weight, the others #8F8F8F. No bounce, no glint, no glow. 44 dp tall in 14 type, words as sentences.
 * Tap a word or swipe across; a change ticks ({@link Theme#feel}). (Until 27 December 2026, square cells side by side,
 * the chosen one's ground fading over.)
 */
final class Segmented extends LinearLayout {
    interface Listener { void picked(int index); }

    /** Chosen and not chosen, as the tab bar uses them: ink and label. (The switch's own chosen word is clay.) */
    static final int ON = 0xFFF2F2F2, OFF = 0xFF8F8F8F;
    private static final int CLAY = 0xFFC18B68, GROUND = 0xFF171717, CHOSEN = 0xFF2C2C2C;
    /** How long the piece takes to slide and the word's colour to change, as on the web (ms). */
    private static final long SLIDE = 320;

    private final float px;
    /** The track's corner (dp): the one curve, or {@link Theme#INSIDE} in a card. */
    private float round = Theme.CORNER;
    private final TextView[] labels;
    private final Glyph[] icons;
    private final Listener listener;
    private final Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final int slop;
    private int selected;
    /** Where the lighter piece stands, in cells from the first, and how chosen each word looks (0 to 1). */
    private float at;
    private final float[] ink;
    private final android.graphics.RectF box = new android.graphics.RectF();
    private ValueAnimator change;
    private float downX;
    private boolean swiping;

    /**
     * Options {@code words} (with {@code glyphs}, {@link Glyph} shapes, or null for words alone), {@code selected}
     * picked; {@code listener} hears when another is picked.
     */
    Segmented(Context c, String[] words, int[] glyphs, int selected, Listener listener) {
        this(c, words, glyphs, null, selected, listener);
    }

    /** As above with a small picture before each word ({@code images}). */
    Segmented(Context c, String[] words, android.graphics.Bitmap[] images, int selected, Listener listener) {
        this(c, words, null, images, selected, listener);
    }

    private Segmented(Context c, String[] words, int[] glyphs, android.graphics.Bitmap[] images, int selected,
                      Listener listener) {
        super(c);
        this.listener = listener;
        this.selected = selected;
        px = c.getResources().getDisplayMetrics().density;
        slop = ViewConfiguration.get(c).getScaledTouchSlop();
        setOrientation(HORIZONTAL);
        setWillNotDraw(false);
        setPadding(Math.round(4 * px), 0, Math.round(4 * px), 0); // the cells take the track's whole height, to be tapped anywhere in it
        at = selected;
        labels = new TextView[words.length];
        icons = new Glyph[words.length];
        ink = new float[words.length];
        for (int i = 0; i < words.length; i++) {
            final int index = i;
            ink[i] = i == selected ? 1 : 0;
            LinearLayout option = new LinearLayout(c);
            option.setOrientation(HORIZONTAL);
            option.setGravity(Gravity.CENTER);
            option.setMinimumHeight(Math.round(44 * px));
            option.setPadding(Math.round(6 * px), 0, Math.round(6 * px), 0);
            if (glyphs != null) {
                ImageView icon = new ImageView(c);
                icons[i] = new Glyph(glyphs[i], i == selected ? CLAY : OFF, false, 1.5f);
                icon.setImageDrawable(icons[i]);
                LinearLayout.LayoutParams ip = new LinearLayout.LayoutParams(Math.round(16 * px), Math.round(16 * px));
                ip.rightMargin = Math.round(7 * px);
                option.addView(icon, ip);
            } else if (images != null && images[i] != null) {
                ImageView pic = new ImageView(c);
                pic.setImageBitmap(images[i]);
                LinearLayout.LayoutParams ip = new LinearLayout.LayoutParams(Math.round(16 * px), Math.round(16 * px));
                ip.rightMargin = Math.round(7 * px);
                option.addView(pic, ip);
            }
            TextView t = new Theme.FringeText(c);
            t.setText(words[i]);
            t.setTextSize(14f / Theme.FONT_SCALE); // 14, as Nova's switch
            t.setTypeface(Theme.uiMedium(c)); // the chosen word changes colour, not weight
            
            t.setTextColor(i == selected ? CLAY : OFF);
            t.setSingleLine(true);
            t.setEllipsize(android.text.TextUtils.TruncateAt.END);
            labels[i] = t;
            option.addView(t);
            option.setClickable(true);
            option.setOnClickListener(v -> select(index, true));
            addView(option, new LinearLayout.LayoutParams(0, LayoutParams.WRAP_CONTENT, 1f));
        }
    }

    /**
     * Words that don't fit their cells close up (13, -0.01 em, 2 dp each side), as {@code .seg.tight} does on
     * the web. Call once laid out.
     */
    void fit() {
        boolean tight = false;
        for (TextView t : labels) {
            android.text.Layout l = t.getLayout();
            if (l != null && l.getEllipsisCount(0) > 0) tight = true;
        }
        if (!tight) return;
        for (int i = 0; i < labels.length; i++) {
            labels[i].setTextSize(12f / Theme.FONT_SCALE);
            labels[i].setLetterSpacing(-0.01f);
            ((android.view.View) labels[i].getParent()).setPadding(Math.round(2 * px), 0, Math.round(2 * px), 0);
        }
    }

    /**
     * Picks option {@code index}, the lighter piece sliding to it, the old word fading back as the new one turns clay (or at once, without {@code animate}). Tapping the chosen one again does nothing.
     */
    void select(int index, boolean animate) {
        if (index == selected) return;
        selected = index;
        if (change != null) change.cancel();
        if (animate && isAttachedToWindow()) {
            Theme.feel(this, Theme.SWITCH);
            Theme.stillAt = Math.max(Theme.stillAt, android.os.SystemClock.uptimeMillis() + SLIDE);
            final float from = at;
            final float[] inkFrom = ink.clone();
            change = ValueAnimator.ofFloat(0f, 1f);
            change.setDuration(SLIDE);
            change.setInterpolator(EASE);
            change.addUpdateListener(a -> {
                float k = (float) a.getAnimatedValue();
                at = from + (selected - from) * k;
                for (int i = 0; i < ink.length; i++) ink[i] = inkFrom[i] + ((i == selected ? 1 : 0) - inkFrom[i]) * k;
                paintLabels();
                invalidate();
            });
            change.start();
        } else {
            at = index;
            for (int i = 0; i < ink.length; i++) ink[i] = i == index ? 1 : 0;
            paintLabels();
            invalidate();
        }
        if (listener != null && animate) listener.picked(index);
    }

    int selected() { return selected; }

    /** How the piece slides, as on the web: quick to leave, soft to arrive, never past its place. */
    private static final android.view.animation.PathInterpolator EASE =
            new android.view.animation.PathInterpolator(0.3f, 0.8f, 0.3f, 1f);

    /** The words and icons: clay when chosen, #8F8F8F otherwise, blending as they change. */
    private void paintLabels() {
        for (int i = 0; i < labels.length; i++) {
            int c = Scene.mix(OFF, CLAY, ink[i]);
            labels[i].setTextColor(c);
            if (icons[i] != null) icons[i].setColour(c);
        }
    }

    /** A swipe across the switch moves the choice with the finger. */
    @Override
    public boolean onInterceptTouchEvent(MotionEvent e) {
        switch (e.getActionMasked()) {
            case MotionEvent.ACTION_DOWN:
                downX = e.getX();
                swiping = false;
                return false;
            case MotionEvent.ACTION_MOVE:
                if (!swiping && Math.abs(e.getX() - downX) > slop) {
                    swiping = true;
                    getParent().requestDisallowInterceptTouchEvent(true);
                }
                return swiping;
            default:
                return false;
        }
    }

    @Override
    public boolean onTouchEvent(MotionEvent e) {
        if (!swiping) return super.onTouchEvent(e);
        int n = labels.length;
        float cell = (getWidth() - getPaddingLeft() - getPaddingRight()) / (float) n;
        int i = Math.max(0, Math.min(n - 1, (int) ((e.getX() - getPaddingLeft()) / cell)));
        if (i != selected) select(i, true);
        if (e.getActionMasked() == MotionEvent.ACTION_UP || e.getActionMasked() == MotionEvent.ACTION_CANCEL) swiping = false;
        return true;
    }

    /** For a switch in a card: its corners are half the card's. */
    Segmented inCard() { round = Theme.INSIDE; invalidate(); return this; }

    /** The track, and the lighter piece where it stands. */
    @Override
    protected void onDraw(Canvas canvas) {
        int w = getWidth(), h = getHeight(), n = labels.length;
        if (w <= 0 || h <= 0 || n == 0) return;
        paint.setStyle(Paint.Style.FILL);
        box.set(0, 0, w, h);
        paint.setColor(GROUND);
        canvas.drawRoundRect(box, round * px, round * px, paint);
        float pad = 4 * px, cell = (w - 2 * pad) / n, left = pad + cell * at;
        box.set(left, pad, left + cell, h - pad);
        paint.setColor(CHOSEN);
        float corner = Theme.nested(round, 4) * px;
        canvas.drawRoundRect(box, corner, corner, paint);
    }
}

package app.loto.analysis;

import android.content.Context;
import android.graphics.Canvas;
import android.graphics.ColorFilter;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.PixelFormat;
import android.graphics.Rect;
import android.graphics.RectF;
import android.graphics.Typeface;
import android.graphics.drawable.Drawable;
import android.graphics.drawable.GradientDrawable;
import android.graphics.drawable.StateListDrawable;
import android.widget.TextView;

/**
 * The look: Nova, the driver display (see the Nova_Visuals repository). A black page; flat #111 cards, curved at their corners, with
 * #262626 hairlines between rows; greys from black to ink (#F2F2F2) and one warm accent, clay (#C18B68), for what's
 * chosen and what's live; sage (#AAA58C) for "fine". Labels in spaced capitals and everything you read in sentence
 * case; a switch after a car's mode selector ({@link Segmented}) and a black tab bar with a light that glides along
 * its top line ({@link GlassBar}). No glass, no glow, no gradients, no frames: what can be tapped sits on a lighter
 * ground ({@link #GROUND}), what's chosen or held on a lighter one still ({@link #CHOSEN}), and a box to type in has a
 * 2 dp bar along its foot ({@link #well}). Type is Futura 100: Text Medium for reading, Bold for titles and figures.
 * Buttons and switches tick ({@link #feel}).
 * (Nova as of 25 December 2026: LotoLab 3.5, whose copy this was, still draws the lines and the lit frame.)
 */
final class Theme {
    private Theme() {}

    // the greys, black to ink
    static final int BG = 0xFF000000;        // the page: black, all over
    static final int SUNK = 0xFF0A0A0A;      // below a card
    /** A card: flat #111, no line round it. */
    static final int CARD = 0xFF111111;
    /** What can be tapped: a switch's track, a button, a round button's disc, a tag. */
    static final int GROUND = 0xFF171717;
    static final int PRESS = 0xFF181818;     // a card or row while pressed
    /** A box to type in, a monogram, the open card of a list. */
    static final int RAISED = 0xFF1C1C1C;
    /** A box being typed in. */
    static final int TYPING = 0xFF2C2C2C;
    /** The chosen cell of a switch, a button while held. */
    static final int CHOSEN = 0xFF2C2C2C;
    static final int DIV = 0xFF262626;       // hairlines between rows
    static final int EDGE = 0xFF333333;      // the tab bar's line
    static final int RING = 0xFF4D4D4D;      // the bar at a typed box's foot
    // text
    static final int TEXT = 0xFFF2F2F2;      // ink: titles, values
    static final int TEXT_SOFT = 0xFFB2B2B2; // soft: details
    static final int MUTED = 0xFF8F8F8F;     // label: kickers, hints
    static final int DIM = 0xFF737373;       // tick: the quietest text, axis ticks
    /** Chosen and not chosen (the tab bar's: ink and label). */
    static final int ON = Segmented.ON, OFF = Segmented.OFF;
    /** Ink on lit things (the filled button, a lit tile): black. */
    static final int INK = 0xFF000000;
    // the accent and the signals: clay for what's chosen, live or needs a look, sage for "fine"
    static final int CLAY = 0xFFC18B68;
    static final int SAGE = 0xFFAAA58C;
    /** "Needs a look": clay, always with words. */
    static final int AMBER = CLAY;
    /** "Fine": sage, always with words. */
    static final int GREEN = SAGE;

    private static final Scene LIGHT = Scene.idle();

    /** The one accent everything is drawn in: clay. */
    static Scene accent() {
        return LIGHT;
    }

    /** The accent (#C18B68), for what's chosen, live or stands out from fair. */
    static int key() {
        return LIGHT.key;
    }

    /** A hairline between rows: #262626. */
    static int hairline() {
        return DIV;
    }

    // ---- haptics ----

    /** A button, a row, a tab: a light tick. */
    static final int TAP = 0;
    /** A switch's choice moves (tap or swipe), not when the chosen one is tapped again. */
    static final int SWITCH = 1;
    /** Each repeat of a held stepper. */
    static final int STEP = 2;

    /**
     * A light tick under the finger, as Nova's haptics: {@link #TAP}, {@link #SWITCH} or {@link #STEP}. It follows the
     * phone's own touch-feedback setting, so someone who turned that off feels nothing.
     */
    static void feel(android.view.View v, int kind) {
        if (v == null) return;
        int k;
        if (kind == SWITCH) k = android.os.Build.VERSION.SDK_INT >= 34 ? android.view.HapticFeedbackConstants.SEGMENT_TICK
                : android.view.HapticFeedbackConstants.CONTEXT_CLICK;
        else if (kind == STEP) k = android.os.Build.VERSION.SDK_INT >= 34 ? android.view.HapticFeedbackConstants.SEGMENT_FREQUENT_TICK
                : android.view.HapticFeedbackConstants.CLOCK_TICK;
        else k = android.view.HapticFeedbackConstants.CONTEXT_CLICK;
        v.performHapticFeedback(k);
    }

    /** Every animation a touch starts has ended this long after the finger touched (ms). */
    static final long SETTLED = 1200;
    /** When the finger last touched the screen ({@code SystemClock.uptimeMillis}), set by the activity. */
    static long touchedAt = -1;

    /**
     * When the motion a control started (a switch's choice fading over) will be through ({@code
     * SystemClock.uptimeMillis}). Animators run on the main thread, so a screen built or redrawn while they run stops
     * them in their tracks: work like that waits for this ({@link #whenStill}).
     */
    static long stillAt;

    /**
     * Runs {@code r} once the motion a control started has played ({@link #stillAt}), at once if nothing is moving. For
     * work that blocks the main thread for a while (a page built afresh, the widgets redrawn), so a switch's change is
     * seen whole, as it is on the web where it runs off the main thread.
     */
    static void whenStill(android.view.View v, Runnable r) {
        long wait = stillAt - android.os.SystemClock.uptimeMillis();
        if (wait <= 0) r.run();
        else v.postDelayed(r, wait);
    }

    /** Nova's ease: quick out of the gate, landing softly without a long tail (cubic-bezier(0.2, 0.8, 0.2, 1)). */
    static android.animation.TimeInterpolator ease() {
        return new android.view.animation.PathInterpolator(0.2f, 0.8f, 0.2f, 1f);
    }

    private static Typeface uiMedium, uiSemi, uiBold, monoMedium, monoSemi, monoBold;

    /**
     * How large text is drawn for a given size. Every size was tuned for Carbon+, the font before Futura, whose capitals
     * are 0.58 of its size; Futura's are 0.754, so sizes are scaled by this to keep the same capital height.
     */
    static final float FONT_SCALE = 0.58f / 0.754f;

    private static synchronized void init(Context c) {
        if (uiMedium != null) return;
        Context app = c.getApplicationContext();
        // Futura 100 everywhere: Text Medium (cut for small sizes) for text and numbers, Bold for titles and labels.
        Typeface regular = load(app, "fonts/futura100-text-medium.otf", Typeface.create("sans-serif-medium", Typeface.NORMAL));
        Typeface bold = load(app, "fonts/futura100-bold.otf", Typeface.create("sans-serif", Typeface.BOLD));
        uiMedium = regular;
        uiSemi = regular;
        uiBold = bold;
        monoMedium = regular;
        monoSemi = regular;
        monoBold = bold;
    }

    private static Typeface load(Context c, String asset, Typeface fallback) {
        try {
            return Typeface.createFromAsset(c.getAssets(), asset);
        } catch (Exception e) {
            return fallback;
        }
    }

    static Typeface uiMedium(Context c) { init(c); return uiMedium; }
    static Typeface uiSemi(Context c) { init(c); return uiSemi; }
    static Typeface uiBold(Context c) { init(c); return uiBold; }
    static Typeface monoMedium(Context c) { init(c); return monoMedium; }
    static Typeface monoSemi(Context c) { init(c); return monoSemi; }
    static Typeface monoBold(Context c) { init(c); return monoBold; }

    // ---- drawables ----

    static float dp(Context c, float v) { return v * c.getResources().getDisplayMetrics().density; }

    /** A line's width: 1 dp, never under one pixel. */
    private static int line(Context c) {
        return Math.max(1, Math.round(dp(c, 1)));
    }

    /**
     * A plain box with an optional 1 dp line (stroke = 0 for none). A radius of 50 dp or more is a pill's and kept;
     * {@link #INSIDE} is for a box in a card; any other above 0 is {@link #CORNER}, Nova's one curve; 0 is square (a bar, a small mark).
     */
    static GradientDrawable box(Context c, int fill, int stroke, float radiusDp) {
        GradientDrawable g = new GradientDrawable();
        g.setColor(fill);
        g.setCornerRadius(dp(c, radiusDp >= 50 || radiusDp == INSIDE ? radiusDp : radiusDp > 0 ? CORNER : 0));
        if (stroke != 0) g.setStroke(line(c), stroke);
        return g;
    }

    /** The one curve (dp): a card's, a box's, a filter's and a switch's track's alike. What's inside them follows {@link #nested}. */
    static final float CORNER = 12;

    /** A box's, a switch's or a list's corner (dp) in a card: half the card's. */
    static final float INSIDE = 6;

    /**
     * The corner of a shape inside another: the outer corner less the gap between them, so both curves share one centre,
     * and at most it halves (12, 6, 4): always less round than what holds it, and never sharp.
     */
    static float nested(float outer, float gap) { return Math.max(4, Math.max(outer / 2, outer - gap)); }

    /** Has {@code v} cut what reaches its corners to its background's shape: a held row, a picture, a block of colour. */
    static void cut(android.view.View v) { v.setClipToOutline(true); }

    /**
     * Makes one shape of what {@code v} holds: parts of one thing, 4 dp apart. The four outer corners are {@code v}'s own,
     * and it cuts them; every corner inside is half of that ({@link #INSIDE}), never square. Call it once its parts are
     * in it. Its last row must be full.
     */
    static void group(android.view.ViewGroup v) {
        round(v, CORNER);
        for (int i = 0; i < v.getChildCount(); i++) round(v.getChildAt(i), INSIDE);
    }

    /** Cuts {@code v} to a corner of {@code radiusDp}. */
    private static void round(android.view.View v, float radiusDp) {
        v.setOutlineProvider(new android.view.ViewOutlineProvider() {
            @Override
            public void getOutline(android.view.View view, android.graphics.Outline o) {
                o.setRoundRect(0, 0, view.getWidth(), view.getHeight(), dp(view.getContext(), radiusDp));
            }
        });
        v.setClipToOutline(true);
    }

    /** A card: flat #111, its corners {@link #CORNER} round, no line round it (the radius is kept for the callers). */
    static Drawable card(Context c, float radiusDp) {
        return new Card(dp(c, CORNER), dp(c, 1), CARD);
    }

    /** A ring round something round: 1 dp, #4D4D4D, nothing inside it. */
    static Drawable ring(Context c) {
        GradientDrawable g = new GradientDrawable();
        g.setShape(GradientDrawable.OVAL);
        g.setColor(0);
        g.setStroke(line(c), RING);
        return g;
    }

    /** A round button's face: a disc on the ground (#171717), no ring. */
    static Drawable disc(Context c) {
        GradientDrawable g = new GradientDrawable();
        g.setShape(GradientDrawable.OVAL);
        g.setColor(GROUND);
        return g;
    }

    /** A pill (the floating action): round ends, {@code fill}, and a 1 dp #333 line round it when {@code edged}. */
    static GradientDrawable pill(Context c, int fill, boolean edged) {
        GradientDrawable g = new GradientDrawable();
        g.setColor(fill);
        g.setCornerRadius(dp(c, 100));
        if (edged) g.setStroke(line(c), EDGE);
        return g;
    }

    /** A small tag: round ends on the ground, no line (its words carry {@code colour}). */
    static GradientDrawable tag(Context c, int colour) {
        GradientDrawable g = new GradientDrawable();
        g.setColor(GROUND);
        g.setCornerRadius(dp(c, 100));
        return g;
    }

    /** A small square tag inside a row or a tile's name (Salary, Tracked): the chosen grey, which shows on a card. */
    static GradientDrawable smallTag(Context c) {
        GradientDrawable g = new GradientDrawable();
        g.setColor(CHOSEN);
        return g;
    }

    /** A bill's square (nova_tick, 22 dp): empty on the chosen grey, filled soft once paid, its check drawn in black.
     *  One with nothing to pay yet is the empty square at 40% alpha, never dashed. */
    static GradientDrawable tick(Context c, boolean paid) {
        GradientDrawable g = new GradientDrawable();
        g.setColor(paid ? TEXT_SOFT : CHOSEN);
        return g;
    }

    /**
     * A box to type in: #1C1C1C, its corners {@link #CORNER} round, no line round it; while typing, {@link #TYPING}
     * (give the field a clay caret). A box that is only tapped (a stepper, a picker) stays as it is.
     */
    static Drawable well(Context c, float radiusDp, boolean active) {
        GradientDrawable g = new GradientDrawable();
        g.setColor(active ? TYPING : RAISED);
        g.setCornerRadius(dp(c, radiusDp == INSIDE ? INSIDE : CORNER));
        return g;
    }

    /** A card ({@link #card}): a flat fill in its shape. */
    static final class Card extends Drawable {
        private final float radius;
        private final Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final RectF box = new RectF();

        Card(float radius, float px, int fill) {
            this.radius = radius;
            paint.setColor(fill);
        }

        @Override
        public void draw(Canvas canvas) {
            Rect b = getBounds();
            if (b.width() <= 0 || b.height() <= 0) return;
            box.set(b);
            float r = Math.min(radius, b.height() / 2f);
            if (r <= 0) canvas.drawRect(box, paint);
            else canvas.drawRoundRect(box, r, r, paint);
        }

        @Override
        public void getOutline(android.graphics.Outline outline) {
            outline.setRoundRect(getBounds(), radius);
        }

        @Override public void setAlpha(int alpha) { paint.setAlpha(alpha); }
        @Override public void setColorFilter(ColorFilter cf) { paint.setColorFilter(cf); }
        @Override public int getOpacity() { return PixelFormat.TRANSLUCENT; }
    }

    /**
     * A button with words: a pill, the floating action's shape (its ends half its height round), on the ground or, for
     * the screen's main action, filled in ink; held, a step lighter. Only the shape is the pill's.
     */
    static Drawable button(Context c, boolean lit, boolean pressed) {
        GradientDrawable g = new GradientDrawable();
        g.setColor(lit ? (pressed ? TEXT_SOFT : TEXT) : (pressed ? CHOSEN : GROUND));
        g.setCornerRadius(dp(c, 22));
        return g;
    }

    /**
     * Something that's on (a switch's cell): filled in ink (#F2F2F2) with black words; pressed, soft (#B2B2B2).
          * Its corners {@link #CORNER} round; a button with words is {@link #button}.
     */
    static Drawable lit(Context c, float radiusDp, boolean pressed) {
        int fill = pressed ? TEXT_SOFT : TEXT;
        return box(c, fill, fill, CORNER);
    }

    /** A quiet button's fill: the ground; held, #2C2C2C. */
    static int darkFill() {
        return GROUND;
    }

    /** A quiet button's line: none (kept for the callers). */
    static int darkEdge() {
        return 0;
    }

    /** A button's fill, flat (Nova has no gradients): {@code fill} all over {@code box}. */
    static android.graphics.Shader crystal(RectF box, int fill) {
        return new android.graphics.LinearGradient(box.left, box.top, box.right, box.bottom, fill, fill,
                android.graphics.Shader.TileMode.CLAMP);
    }

    /** Kept for the callers: lines are even all round in Nova, so these only say the line is there. */
    static final float[] DARK_RIM = {1f, 1f, 1f, 1f, 1f, 1f, 1f};
    static final float[] LIT_RIM = DARK_RIM;

    /** A line's colour along its length: in Nova an even 1 px line in {@code colour}, as strong as the strongest of {@code alphas}. */
    static android.graphics.Shader glassEdge(RectF box, int colour, float[] alphas) {
        float a = 0;
        for (float x : alphas) a = Math.max(a, x);
        int c = Scene.alpha(colour, Math.min(1f, a));
        return new android.graphics.LinearGradient(box.left, box.top, box.right, box.bottom, c, c,
                android.graphics.Shader.TileMode.CLAMP);
    }

    /** Something that's off (a switch's cell): on the ground (#171717), no line; held, #2C2C2C. Its corners {@link #CORNER} round; a button with words is {@link #button}. */
    static Drawable dark(Context c, float radiusDp, boolean pressed) {
        return box(c, pressed ? CHOSEN : GROUND, 0, CORNER);
    }

    /** A round button for an icon alone (44): a disc on the ground, no ring; held, #2C2C2C (from Fuji Remote's copy). */
    static Drawable darkRound(Context c, boolean pressed) {
        GradientDrawable g = new GradientDrawable();
        g.setShape(GradientDrawable.OVAL);
        g.setColor(pressed ? CHOSEN : GROUND);
        return g;
    }

    /** A TextView in Futura, its size set for it ({@link #FONT_SCALE}). No fringe, no glow. */
    static class FringeText extends TextView {
        /** Sizes as tuned for Carbon+, drawn at the same capital height in Futura ({@link #FONT_SCALE}). */
        @Override
        public void setTextSize(int unit, float size) {
            super.setTextSize(unit, size * FONT_SCALE);
        }

        FringeText(Context c) {
            super(c);
        }

        @Override
        protected void onDraw(Canvas canvas) {
            Lens.text(this, canvas);
            super.onDraw(canvas);
        }
    }

    /** Figures: plain ink, tabular, never letter-spaced (the name is from when they were polished silver). */
    static class Chrome extends TextView {
        Chrome(Context c) {
            super(c);
            setFontFeatureSettings("tnum");
        }

        @Override
        public void setTextSize(int unit, float size) {
            super.setTextSize(unit, size * FONT_SCALE);
        }
    }

    /** An input in Futura, as {@link FringeText}. */
    static class FringeEdit extends android.widget.EditText {
        @Override
        public void setTextSize(int unit, float size) {
            super.setTextSize(unit, size * FONT_SCALE);
        }

        FringeEdit(Context c) {
            super(c);
        }

        @Override
        protected void onDraw(Canvas canvas) {
            Lens.text(this, canvas);
            super.onDraw(canvas);
        }
    }

    /** Small label (a kicker): capitals, 12, spaced +0.08em, as Nova's labels. */
    static void label(Context c, TextView t) {
        t.setAllCaps(true);
        t.setTypeface(uiMedium(c));
        t.setTextSize(12);
        t.setLetterSpacing(0.08f);
    }

    static StateListDrawable pressable(Drawable normal, Drawable pressed) {
        StateListDrawable s = new StateListDrawable();
        s.addState(new int[]{android.R.attr.state_pressed}, pressed);
        s.addState(new int[]{}, normal);
        return s;
    }

    /**
     * A readout's ground, round which a 1 dp line traces itself and fades, as the display's start-up (no borders at rest): the line runs round from the top left, clockwise,
     * in {@code ms}, starting {@code delayMs} after it was made, in {@code colour}, over {@code fill} (0 for none).
     * Its corners are {@link #INSIDE} round, as inside a card. Made just after a touch, it's squeezed to end by {@link #SETTLED} after that touch, however long the
     * screen took to build.
     */
    static final class Frame extends Drawable {
        private final Paint fill = new Paint(Paint.ANTI_ALIAS_FLAG), stroke = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final float width, round;
        private final long born = android.os.SystemClock.uptimeMillis();
        private final long start, end;
        private final android.animation.TimeInterpolator ease = ease();
        private final Path path = new Path(), part = new Path();
        private final android.graphics.PathMeasure measure = new android.graphics.PathMeasure();

        Frame(Context c, int colour, int fillColour, long delayMs, long ms) {
            width = line(c);
            round = dp(c, INSIDE);
            fill.setColor(fillColour);
            stroke.setStyle(Paint.Style.STROKE);
            stroke.setStrokeWidth(width);
            stroke.setStrokeCap(Paint.Cap.BUTT);
            stroke.setStrokeJoin(Paint.Join.ROUND);
            stroke.setColor(colour);
            long delay = Math.max(0, delayMs), length = Math.max(1, ms);
            long limit = touchedAt + SETTLED - 50, left = limit - born;
            if (touchedAt >= 0 && born - touchedAt < SETTLED && delay + length > left) { // squeeze it into what's left
                float k = Math.max(240f, left) / (delay + length);
                delay = Math.round(delay * k);
                length = Math.max(1, Math.round(length * k));
            }
            start = born + delay;
            end = start + length;
        }

        @Override
        protected void onBoundsChange(Rect b) {
            float in = width / 2f;
            path.rewind();
            float l = b.left + in, t = b.top + in, r = b.right - in, f = b.bottom - in;
            float c = Math.min(round, Math.min(b.width(), b.height()) / 2f) * 2;
            path.moveTo(l + c / 2, t);
            path.arcTo(r - c, t, r, t + c, -90, 90, false);
            path.arcTo(r - c, f - c, r, f, 0, 90, false);
            path.arcTo(l, f - c, l + c, f, 90, 90, false);
            path.arcTo(l, t, l + c, t + c, 180, 90, false);
            path.close();
            measure.setPath(path, true);
        }

        @Override
        public void draw(Canvas canvas) {
            Rect b = getBounds();
            if (b.width() <= 0 || b.height() <= 0) return;
            if ((fill.getColor() >>> 24) != 0) canvas.drawRoundRect(b.left, b.top, b.right, b.bottom, round, round, fill);
            float t = (android.os.SystemClock.uptimeMillis() - start) / (float) (end - start);
            if (t >= 1f) {
                float left = 1f - (t - 1f) * (end - start) / 280f; // the line fades: nothing is framed at rest
                if (left <= 0f) return;
                int whole = stroke.getAlpha();
                stroke.setAlpha(Math.round(whole * left));
                canvas.drawPath(path, stroke);
                stroke.setAlpha(whole);
                invalidateSelf();
                return;
            }
            if (t > 0f) {
                part.rewind();
                measure.getSegment(0, measure.getLength() * ease.getInterpolation(t), part, true);
                canvas.drawPath(part, stroke);
            }
            invalidateSelf();
        }

        @Override public void setAlpha(int alpha) { stroke.setAlpha(alpha); fill.setAlpha(alpha); }
        @Override public void setColorFilter(ColorFilter cf) { stroke.setColorFilter(cf); }
        @Override public int getOpacity() { return PixelFormat.TRANSLUCENT; }
    }
}

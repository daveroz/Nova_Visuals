package nova

/**
 * Nova — light in fog: the tokens for Android, as Kotlin constants (ARGB ints, dp and sp as Float).
 * Dark only. The reference drawables that use these (glass, squircle corners, lamps, the stage)
 * are in reference/android/.
 */
object Nova {
    // ---- colour ----
    const val NIGHT = 0xFF060708.toInt()
    const val TEXT = 0xFFF2F3F5.toInt()
    const val TEXT_SOFT = 0xFFCDD0D6.toInt()
    const val MUTED = 0xFF9EA2AA.toInt()
    const val DIM = 0xFF6E727B.toInt()
    const val AMBER = 0xFFEB9438.toInt()
    const val AMBER_LIGHT = 0xFFF0AE6A.toInt()
    const val AMBER_DEEP = 0xFFC97624.toInt()
    const val INK = 0xFF1A0F04.toInt()
    const val LED = 0xFFFDF2E7.toInt()
    const val FOG = 0xFFC4C6CA.toInt()
    const val GREEN = 0xFF34D399.toInt()
    const val RED = 0xFFF2766B.toInt()

    // ---- glass (top, middle, bottom of the fill) ----
    val PANE = intArrayOf(0xC71B1C20.toInt(), 0xD1111216.toInt(), 0xDB0C0D10.toInt())
    val BAR = intArrayOf(0xE61B1C20.toInt(), 0xEB111215.toInt(), 0xF00C0D10.toInt())
    val LENS = intArrayOf(0x2EFFFFFF, 0x1AFFFFFF, 0x14FFFFFF)
    val WELL = intArrayOf(0x8C000000.toInt(), 0x73000000, 0x66000000)
    const val SHEEN = 0x0DFFFFFF
    const val DEPTH = 0x33000000
    const val RIM_LIT = 0x42FFFFFF
    const val RIM_MID = 0x2EFFFFFF
    const val RIM_FAINT = 0x1CFFFFFF
    const val RIM_WARM = 0xFFD2A6 // its alpha rises to 0x60 with the light behind
    const val HAIRLINE = 0x14FFFFFF
    const val KEY_GLASS = 0x2EEB9438 // a pressed pane: the key light on it

    // ---- shape (dp) ----
    const val SMOOTHING = 0.6f
    const val RADIUS_CARD = 16f
    const val RADIUS_TILE = 14f
    const val RADIUS_APP_ICON = 18f
    const val RADIUS_ICON_SQUARE = 9f
    const val RADIUS_SHEET = 26f
    const val RIM_DP = 0.6f

    // ---- space (dp) ----
    const val PAGE_MARGIN = 20f
    const val CARD_PADDING = 16f
    const val CARD_GAP = 12f
    const val TOUCH = 44f
    const val BUBBLE = 44f
    const val PILL_HEIGHT = 52f
    const val TAB_BAR_HEIGHT = 70f
    const val TAB_BAR_MARGIN = 14f
    const val TAB_SPACE = 104f

    // ---- type (sp; letter spacing in ems) ----
    const val DISPLAY = 84f
    const val VALUE = 34f
    const val TITLE = 28f
    const val WIDE = 20f
    const val EYEBROW = 10f
    const val LABEL = 10f
    const val BODY = 14f
    const val CAPTION = 8f
    const val TRACK_LABEL = 0.22f
    const val TRACK_WIDE = 0.32f

    // ---- stage ----
    const val KEY_PEAK = 0.42f
    const val FILL_PEAK = 0.18f
    const val FOG_PEAK = 0.07f
    const val RIG_LAMPS = 7
    const val RIG_CHASE_S = 7f
    const val FRAME_MS = 33L
}

/*
 * Nova for Jetpack Compose: Worldly's tokens (tokens/nova.tokens.json) as Kotlin values, and the light rule
 * (reference/android/Scene.java) as NovaLight.of. Drop it into a Compose module and change the package.
 *
 * Fonts: put fonts/futura100-text-medium.otf and fonts/futura100-bold.otf in res/font as futura100_text_medium.otf and
 * futura100_bold.otf (Futura 100 is commercial; see fonts/README.md). Until then NovaType falls back to sans-serif.
 */
package nova

import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.animation.core.Easing
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp
import kotlin.math.abs
import kotlin.math.max
import kotlin.math.min
import kotlin.math.pow
import kotlin.math.roundToInt

object NovaColor {
    // the room and the glass
    val Room = Color(0xFF000000)
    val Glass = Color(0xFF090B12)
    const val GlassApp = 0.96f
    const val GlassWidget = 0.84f
    const val GlassDialog = 0.98f
    const val GlassConverter = 0.97f
    val Ice = Color(0xFFE2EEFF)
    val PrismCyan = Color(0xFF7CD6FF)
    val PrismAmber = Color(0xFFFFA860)

    // text, choices and signals
    val Text = Color(0xFFEEF4F8)
    val TextSoft = Color(0xFFC9D4DD)
    val Muted = Color(0xFF8FA0B3)
    val Dim = Color(0xFF6F8091)
    val On = Color(0xFFF4F7FA)
    val Off = Color(0xFF7D8899)
    val Eyes = Color(0xFFF5F4FA)
    val Green = Color(0xFF34D399)
    /** Needs a look. Never decoration. */
    val Amber = Color(0xFFEB9438)

    // parts
    val Track = Color(0xFF10131A)
    val PillTop = Color(0xFF2C313B)
    val PillBottom = Color(0xFF22262E)
    val TodayTop = Color(0xFF30353F)
    val TodayBottom = Color(0xFF22262E)
    val Disc = Color(0xFF1E222A)
    val Allow = Color(0xFF2A2F39)
    val AllowPressed = Color(0xFF363C48)
    val WellTop = Color(0xFF111520)
    val WellBottom = Color(0xFF080A10)
    val Dock = Color(0xFF14171E).copy(alpha = 0.74f)
    val LightPill = Color(0xFFEEF2F7)
    val Ink = Color(0xFF0B0D12)

    val Hairline = Ice.copy(alpha = 0.07f)
    val Chrome = Brush.verticalGradient(0f to Color.White, 0.42f to Color(0xFFE6EAF0), 1f to Color(0xFFA3ACB8))
}

/** A glass rim's strength from the top left (0) to the bottom right (1), drawn as a 135-degree gradient in one colour. */
object NovaRim {
    val At = floatArrayOf(0f, 0.2f, 0.35f, 0.5f, 0.65f, 0.8f, 1f)
    val Dark = floatArrayOf(0.27f, 0.2f, 0.06f, 0.03f, 0.06f, 0.13f, 0.15f)
    val Lit = floatArrayOf(0.8f, 0.66f, 0.36f, 0.28f, 0.34f, 0.5f, 0.56f)
    val Ring = floatArrayOf(0.75f, 0.55f, 0.28f, 0.2f, 0.26f, 0.42f, 0.5f)
    val Bar = floatArrayOf(0.55f, 0.46f, 0.3f, 0.24f, 0.28f, 0.36f, 0.4f)
    const val Bevel = 0.35f

    fun brush(color: Color, alphas: FloatArray) =
        Brush.linearGradient(*At.indices.map { At[it] to color.copy(alpha = alphas[it]) }.toTypedArray())
}

object NovaShape {
    val Control = 12.dp
    val Track = 14.dp
    val SegmentPill = 11.6.dp
    val Amount = 16.dp
    val Card = 22.dp
    val Widget = 28.dp
    val Today = 12.dp
}

object NovaSpace {
    val Page = 18.dp
    val PageTop = 18.dp
    val PageFoot = 162.dp
    val Gap = 10.dp
    val FaceDisc = 50.dp
    val FaceGap = 14.dp
    val HeadBelow = 22.dp
    val SectionAbove = 30.dp
    val SectionBelow = 12.dp
    val SectionIn = 4.dp
    val HintAbove = 10.dp
    val RowPadVertical = 14.dp
    val RowPadStart = 18.dp
    val RowPadEnd = 16.dp
    val RowIcon = 22.dp
    val RowIconGap = 14.dp
    val Flag = 32.dp
    val Chevron = 18.dp
    val Hairline = 0.7.dp
    val HairlineIn = 18.dp
    val TileHeight = 150.dp
    val TileWide = 128.dp
    val TilePad = 16.dp
    val IconDisc = 42.dp
    val SegmentHeight = 42.dp
    val SegmentPad = 4.dp
    val SegmentIcon = 19.dp
    val TabBar = 70.dp
    val TabIcon = 26.dp
    val PillAboveTabs = 16.dp
    val WidgetGap = 16.dp
}

object NovaType {
    /** Futura 100 Text Medium and Bold; replace with FontFamily(Font(R.font.futura100_text_medium, FontWeight.Medium), Font(R.font.futura100_bold, FontWeight.Bold)). */
    var Family: FontFamily = FontFamily.SansSerif

    private fun medium(size: Float, color: Color = NovaColor.Text, line: Float = 1.3f) =
        TextStyle(fontFamily = Family, fontWeight = FontWeight.Medium, fontSize = size.sp, lineHeight = (size * line).sp, color = color)
    private fun caps(size: Float, tracking: Float, color: Color = NovaColor.Text) =
        TextStyle(fontFamily = Family, fontWeight = FontWeight.Bold, fontSize = size.sp, letterSpacing = tracking.em, color = color)

    // Bold capitals are written in capitals (Worldly's smart uppercase): pass text.uppercase() for these.
    val Title get() = caps(18.5f, 0.08f)
    val Section get() = caps(8.8f, 0.2f, NovaColor.Muted)
    val Segment get() = caps(9.6f, 0.14f, NovaColor.Off)
    val Tab get() = caps(8.5f, 0.12f, NovaColor.Off)
    val Button get() = caps(10f, 0.16f)
    val SmallButton get() = caps(8.8f, 0.16f, NovaColor.On)
    val DialogTitle get() = caps(12.3f, 0.14f)
    val TileName get() = caps(12.3f, 0.06f).copy(fontWeight = FontWeight.Medium)

    val Sub get() = medium(10.4f, NovaColor.Muted)
    val RowTitle get() = medium(12.3f, line = 1.25f)
    val RowValue get() = medium(10.8f, NovaColor.TextSoft, 1f)
    val Detail get() = medium(9.6f, NovaColor.Muted, 1.45f)
    val Hint get() = medium(9.6f, NovaColor.Dim, 1.55f)
    val City get() = medium(13.1f, line = 1.2f)
    /** Draw with NovaColor.Chrome as the brush (TextStyle(brush = NovaColor.Chrome)). */
    val BigTime get() = medium(29.2f, line = 1.1f)
    val Amount get() = medium(23.1f)
    val WidgetLabel get() = medium(8f, NovaColor.Muted, 1f)
}

object NovaMotion {
    /** Android's DecelerateInterpolator(f): 1 - (1 - t)^(2f). */
    fun decelerate(f: Float = 1f) = Easing { t -> 1f - (1f - t).pow(2f * f) }
    val InOut: Easing = CubicBezierEasing(0.42f, 0f, 0.58f, 1f)

    const val TabChange = 200       // fade in, rise 6 dp, InOut
    const val TabRise = 6
    const val Segment = 240         // decelerate(1.6)
    const val FaceMorph = 220       // decelerate(1.4)
    const val Blink = 180
    const val DoubleBlink = 360
    const val Glance = 170          // decelerate(1)
    const val Dizzy = 900           // two turns
    const val Doze = 45_000         // then sleepy 1.6 s, then asleep
    const val Wake = 700            // surprised
    const val FlashTap = 1600
    const val FlashNewTab = 1100
    const val FlashSaved = 1500
    const val FlashPicked = 1600
    const val SkyFps = 8
    const val SoundFps = 20
    const val PatternFps = 12
    const val SbbLapSeconds = 58.5f
}

/**
 * The one colour of light and its shades, from the playing song's primary colour (Scene.java):
 *   val light = NovaLight.of(Color(0xFF8B5CF6))      // violet cover
 *   NovaLight.Idle                                    // Worldly's ice while nothing plays
 */
data class NovaLight(
    val key: Color, val hot: Color, val deep: Color, val led: Color, val line: Color, val quiet: Color,
    val litFill: Color, val litRim: Color, val onLit: Color, val darkFill: Color, val darkRim: Color,
) {
    companion object {
        private val White = Color.White

        private fun mix(a: Color, b: Color, f: Float) =
            Color(a.red + (b.red - a.red) * f, a.green + (b.green - a.green) * f, a.blue + (b.blue - a.blue) * f)
        private fun lin(c: Float) = if (c <= 0.04045f) c / 12.92f else ((c + 0.055f) / 1.055f).pow(2.4f)
        fun luminance(c: Color) = 0.2126f * lin(c.red) + 0.7152f * lin(c.green) + 0.0722f * lin(c.blue)
        private fun readable(c: Color, least: Float): Color {
            val l = luminance(c)
            return if (l >= least) c else mix(c, White, (least - l) / (1 - l))
        }
        private fun q(v: Float) = (v * 255f).roundToInt().coerceIn(0, 255) / 255f
        private fun gain(c: Color, g: Float) = Color(q(min(1f, c.red * g)), q(min(1f, c.green * g)), q(min(1f, c.blue * g)))
        private fun deepOf(c: Color) = Color(q(0.93f * c.red.pow(1.25f)), q(0.93f * c.green.pow(1.25f)), q(0.93f * c.blue.pow(1.25f)))
        private fun hotOf(c: Color) = mix(gain(c, 1.6f), White, 0.33f)

        private fun make(key: Color, deep: Color, hot: Color): NovaLight {
            val line = readable(mix(key, Color(0xFFF4EFE6), 0.3f), 0.42f)
            return NovaLight(
                key = key, hot = hot, deep = deep,
                led = mix(key, White, 0.88f),
                line = line,
                quiet = readable(mix(key, NovaColor.TextSoft, 0.62f), 0.5f),
                litFill = key,
                litRim = mix(key, Color(0xFFFFF8EE), 0.6f),
                onLit = if (luminance(key) > 0.3f) Color(0xFF0B0A12) else White,
                darkFill = mix(Color(0xFF141823), key, 0.04f),
                darkRim = mix(NovaColor.Ice, line, 0.1f),
            )
        }

        /** Worldly's own light while nothing plays: the crystal logo's frosted ice. */
        val Idle = make(Color(0xFF8FCBFF), Color(0xFF2F7FE8), Color(0xFFE9F6FF))

        /** A light of colour [key], already lifted to read as light. */
        fun light(key: Color) = make(key, deepOf(key), hotOf(key))

        /** A cool white, for covers and apps with no colour of their own. */
        val Neutral get() = light(Color(0xFFD2DEEA))

        /** The light for a cover's primary colour: lifted so it reads as light; grey, black or white give the neutral one. */
        fun of(primary: Color): NovaLight {
            val r = primary.red; val g = primary.green; val b = primary.blue
            val mx = max(r, max(g, b)); val mn = min(r, min(g, b)); val d = mx - mn
            var h = when {
                d == 0f -> 0f
                mx == r -> ((g - b) / d) % 6f
                mx == g -> (b - r) / d + 2f
                else -> (r - g) / d + 4f
            }
            h = (h * 60f + 360f) % 360f
            var s = if (mx > 0f) d / mx else 0f
            var v = mx
            if (s < 0.2f || v < 0.12f) return Neutral
            s = s.coerceIn(0.55f, 0.85f)
            v = max(0.92f, v)
            val c = v * s; val x = c * (1 - abs((h / 60f) % 2f - 1)); val m = v - c
            val (r1, g1, b1) = when {
                h < 60 -> Triple(c, x, 0f); h < 120 -> Triple(x, c, 0f); h < 180 -> Triple(0f, c, x)
                h < 240 -> Triple(0f, x, c); h < 300 -> Triple(x, 0f, c); else -> Triple(c, 0f, x)
            }
            return light(Color(q(r1 + m), q(g1 + m), q(b1 + m)))
        }
    }
}

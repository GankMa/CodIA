package com.appsql

import android.os.Bundle
import androidx.compose.ui.graphics.lerp
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.drawscope.translate
import kotlinx.coroutines.delay
import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.relocation.BringIntoViewRequester
import androidx.compose.foundation.relocation.bringIntoViewRequester
import androidx.compose.foundation.Canvas
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import android.media.AudioManager
import android.media.ToneGenerator
import androidx.compose.ui.platform.LocalContext
import com.appsql.R
import androidx.compose.foundation.Image
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.withStyle
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.ui.draw.scale
import androidx.compose.ui.graphics.Brush
import android.content.SharedPreferences
import java.time.LocalDate
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.semantics.Role
import androidx.activity.ComponentActivity
import androidx.activity.SystemBarStyle
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.animation.*
import androidx.compose.animation.core.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

val Azul = Color(0xFF3050A6)
const val AJUSTES = -4
const val LENGUAJES = -3
const val MAPA = -2
const val RUTA = -1
const val PERFIL = -5
const val CALENDARIO = -6

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val barra = SystemBarStyle.dark(android.graphics.Color.TRANSPARENT)
        enableEdgeToEdge(barra, barra)
        @Suppress("DEPRECATION")
        val hercios = windowManager.defaultDisplay.supportedModes.maxOf { it.refreshRate }
        window.attributes = window.attributes.apply { preferredRefreshRate = hercios }
        val prefs = getSharedPreferences("progreso", MODE_PRIVATE)
        cargar(this)
        etapaActual.intValue = prefs.getInt("etapa", 0)
        if (prefs.getBoolean("avisos", false)) programar(this, true)
        setContent {
            var claro by remember { mutableStateOf(prefs.getBoolean("claro", false)) }
            LaunchedEffect(claro) {
                val t = android.graphics.Color.TRANSPARENT
                val estilo = if (claro) SystemBarStyle.light(t, t) else SystemBarStyle.dark(t)
                enableEdgeToEdge(estilo, estilo)
            }
            val colores = if (claro) lightColorScheme(primary = Azul, onPrimary = Color.White,
                background = Color.White, surface = Color.White,
                secondaryContainer = Color(0xFFD6E0FF), surfaceContainer = Color(0xFFF1F3F9))
            else darkColorScheme(primary = Azul, onPrimary = Color.White,
                background = Color(0xFF1A1A1A), surface = Color(0xFF1A1A1A),
                secondaryContainer = Color(0xFF27418A), surfaceContainer = Color(0xFF222533))
            MaterialTheme(colorScheme = colores) {
                Surface(Modifier.fillMaxSize()) {
                    var pantalla by remember { mutableIntStateOf(RUTA) }
                    var aprobados by remember { mutableIntStateOf(prefs.getInt("e${etapaActual.intValue}", 0)) }
                    BackHandler(pantalla != RUTA) { pantalla = RUTA }
                    Column(Modifier.safeDrawingPadding()) {
                    if (pantalla == RUTA) Encabezado(rachaActual(prefs), aprobados, { pantalla = CALENDARIO },
                        { pantalla = PERFIL }, { pantalla = AJUSTES })
                    AnimatedContent(pantalla, modifier = Modifier.weight(1f), transitionSpec = {
                        val d = if (targetState > initialState) 1 else -1
                        (slideInHorizontally(tween(350)) { it * d } + fadeIn()) togetherWith
                            (slideOutHorizontally(tween(350)) { -it * d } + fadeOut())
                    }, label = "pantalla") { p ->
                        Column(
                            Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(if (p >= 0) 0.dp else 20.dp),
                            verticalArrangement = Arrangement.spacedBy(14.dp),
                            horizontalAlignment = Alignment.CenterHorizontally
                        ) {
                            when (p) {
                                AJUSTES -> Ajustes(prefs, claro) { claro = it; prefs.edit().putBoolean("claro", it).apply() }
                                LENGUAJES -> Lenguajes(guia.indices.sumOf { prefs.getInt("e$it", 0) }, rachaActual(prefs), { pantalla = AJUSTES }) { pantalla = MAPA }
                                MAPA -> Mapa(prefs) {
                                    etapaActual.intValue = it
                                    aprobados = prefs.getInt("e$it", 0)
                                    prefs.edit().putInt("etapa", it).apply()
                                    pantalla = RUTA
                                }
                                RUTA -> Ruta(aprobados) { pantalla = it }
                                PERFIL -> Perfil(prefs, aprobados)
                                CALENDARIO -> Calendario(prefs)
                                else -> Practica(p, { pantalla = RUTA }) {
                                    registrarDia(prefs)
                                    if (p + 1 > aprobados) {
                                        aprobados = p + 1
                                        prefs.edit().putInt("e${etapaActual.intValue}", aprobados).apply()
                                    }
                                }
                            }
                        }
                    }
                    if (pantalla < 0) BarraInferior(pantalla) { pantalla = it }
                    }
                }
            }
        }
    }
}

fun rachaActual(p: SharedPreferences): Int =
    if (LocalDate.now().toEpochDay() - p.getLong("dia", 0L) <= 1) p.getInt("racha", 0) else 0

fun registrarDia(p: SharedPreferences) {
    val hoy = LocalDate.now().toEpochDay()
    if (p.getLong("dia", 0L) != hoy)
        p.edit().putStringSet("dias", diasDeRacha(p).map { it.toString() }.toSet() + hoy.toString())
            .putInt("racha", rachaActual(p) + 1).putLong("dia", hoy).apply()
}

@Composable
fun Relieve(modifier: Modifier, forma: Shape, activo: Boolean, accion: () -> Unit, contenido: @Composable () -> Unit) {
    val toque = remember { MutableInteractionSource() }
    val presionado by toque.collectIsPressedAsState()
    val escala by animateFloatAsState(if (presionado) 0.96f else 1f,
        spring(Spring.DampingRatioMediumBouncy, Spring.StiffnessMedium), label = "escala")
    val tonos = if (activo) listOf(Color(0xFF3050A6), Color(0xFF27418A)) else if (esClaro()) listOf(Color(0xFFEEF0F5), Color(0xFFE2E5EC))
        else listOf(Color(0xFF252A39), Color(0xFF1D212D))
    Box(modifier.scale(escala).padding(bottom = 3.dp), propagateMinConstraints = true) {
        Box(
            Modifier.shadow(if (presionado) 1.dp else 3.dp, forma).background(Brush.verticalGradient(tonos), forma)
                .clickable(toque, null, activo, role = Role.Button, onClick = accion)
                .padding(8.dp),
            contentAlignment = Alignment.Center
        ) { contenido() }
    }
}

@Composable
fun Boton(texto: String, activo: Boolean = true, accion: () -> Unit) {
    Relieve(Modifier.fillMaxWidth().heightIn(min = 57.dp), RoundedCornerShape(28.dp), activo, accion) {
        Text(texto, color = if (activo) Color.White else Color.Gray, fontWeight = FontWeight.Bold,
            textAlign = TextAlign.Center)
    }
}

@Composable
fun Lenguajes(aprobados: Int, racha: Int, ajustes: () -> Unit, abrir: () -> Unit) {
    Row(Modifier.fillMaxWidth(), Arrangement.SpaceBetween, Alignment.CenterVertically) {
        Text(buildAnnotatedString {
            val azul = SpanStyle(color = Color(0xFF3050A6))
            withStyle(azul) { append("</> ") }
            append("Cod")
            withStyle(azul) { append("IA") }
        }, style = MaterialTheme.typography.headlineLarge, fontWeight = FontWeight.Bold)
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
        Row(
            Modifier.background(if (esClaro()) Color(0xFFE7EEFF) else Color(0xFF1A2440), RoundedCornerShape(16.dp)).padding(horizontal = 12.dp, vertical = 8.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(6.dp)
        ) {
            Image(painterResource(R.drawable.fuego), "Racha en días", Modifier.size(24.dp))
            Text("$racha", style = MaterialTheme.typography.titleLarge, fontWeight = FontWeight.Bold)
        }
        IconButton(ajustes) { Icon(Icons.Filled.Settings, "Configuración") }
        }
    }
    listOf("SQL", "Python", "JavaScript").forEachIndexed { i, nombre ->
        val parte = if (i == 0) aprobados / guia.sumOf { it.niveles.size + 2 }.toFloat() else 0f
        val avance by animateFloatAsState(parte, tween(900, easing = FastOutSlowInEasing), label = "curso")
        Relieve(Modifier.fillMaxWidth(), RoundedCornerShape(24.dp), i == 0, abrir) {
            Column(Modifier.fillMaxWidth().padding(10.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Text(nombre, style = MaterialTheme.typography.titleLarge, color = if (i == 0) Color.White else Color.Gray)
                Text(if (i == 0) "${(parte * 100).toInt()}% completado" else "0% (próximamente)", color = if (i == 0) Color(0xFFC5D2EE) else Color.Gray)
                LinearProgressIndicator(progress = { avance }, modifier = Modifier.fillMaxWidth().height(8.dp),
                    color = Color(0xFF8FB0FF), trackColor = Color(0x40000000))
            }
        }
    }
}

@Composable
fun Mapa(p: SharedPreferences, abrir: (Int) -> Unit) {
    Text("Etapas", style = MaterialTheme.typography.headlineMedium)
    guia.forEachIndexed { i, e ->
        val libre = i == 0 || p.getInt("e${i - 1}", 0) > guia[i - 1].niveles.size + 1
        Boton("${i + 1}. ${e.titulo}", libre) { abrir(i) }
    }
}

@OptIn(ExperimentalFoundationApi::class)
@Composable
fun Ruta(aprobados: Int, abrir: (Int) -> Unit) {
    Column(Modifier.fillMaxWidth()) {
        val actual = remember { BringIntoViewRequester() }
        LaunchedEffect(Unit) { delay(450); actual.bringIntoView() }
        val centros = listOf(95f, 175f, 252f, 175f)
        val paso = 101
        val total = nombresNivel.size
        val fondo = MaterialTheme.colorScheme.background
        BoxWithConstraints(Modifier.fillMaxWidth().height((total * paso).dp)) {
            val ancho = maxWidth.value
            fun cx(i: Int) = centros[i % 4] / 360f * (ancho + 40f) - 20f
            fun cy(i: Int) = (total - 1 - i) * paso + 29f
            Canvas(Modifier.matchParentSize()) {
                for (i in 1 until total) {
                    val a = Offset(cx(i - 1).dp.toPx(), cy(i - 1).dp.toPx())
                    val b = Offset(cx(i).dp.toPx(), cy(i).dp.toPx())
                    val medio = (a.y + b.y) / 2
                    val camino = Path().apply { moveTo(a.x, a.y); cubicTo(a.x, medio, b.x, medio, b.x, b.y) }
                    drawPath(camino, if (i <= aprobados) Color(0xFF3050A6) else Color(0xFF3A3F4D),
                        style = Stroke(12.dp.toPx(), cap = StrokeCap.Round))
                }
            }
            for (i in 0 until total) {
                val activo = i <= aprobados
                val marca = maxOf(0, minOf(aprobados, total - 1) - 2)
                Column(
                    Modifier.offset((cx(i) - 65f).dp, ((total - 1 - i) * paso).dp).width(130.dp)
                        .then(if (i == marca) Modifier.bringIntoViewRequester(actual) else Modifier),
                    horizontalAlignment = Alignment.CenterHorizontally
                ) {
                    Bloque3D(activo, { abrir(i) }) {
                        if (i == total - 1 && i >= aprobados) Icon(Icons.Filled.Star, "Examen", Modifier.size(34.dp), if (activo) Color.White else Color.Gray)
                        else if (i < aprobados) Icon(Icons.Filled.Check, "Aprobado", Modifier.size(34.dp), Color.White)
                        else if (activo) Icon(Icons.Filled.PlayArrow, "Empezar", Modifier.size(40.dp), Color.White)
                    }
                    Text(nombresNivel[i], Modifier.padding(top = 5.dp).background(fondo).padding(horizontal = 4.dp),
                        fontSize = 12.sp, maxLines = 2, textAlign = TextAlign.Center,
                        color = if (activo) MaterialTheme.colorScheme.onBackground else Color.Gray)
                }
            }
        }
    }
}

@Composable
fun Bloque3D(activo: Boolean, accion: () -> Unit, contenido: @Composable () -> Unit) {
    val toque = remember { MutableInteractionSource() }
    val presionado by toque.collectIsPressedAsState()
    val escala by animateFloatAsState(if (presionado) 0.92f else 1f, spring(Spring.DampingRatioMediumBouncy), label = "bloque")
    val forma = RoundedCornerShape(20.dp)
    val color = if (activo) Color(0xFF3050A6) else if (esClaro()) Color(0xFFDDE1EB) else Color(0xFF252A39)
    Box(
        Modifier.size(58.dp).scale(escala).shadow(if (presionado) 1.dp else 4.dp, forma)
            .background(Brush.verticalGradient(listOf(lerp(color, Color.White, 0.1f), color)), forma)
            .clickable(toque, null, activo, role = Role.Button, onClick = accion),
        contentAlignment = Alignment.Center
    ) { contenido() }
}

@Composable
fun esClaro() = MaterialTheme.colorScheme.background == Color.White

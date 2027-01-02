package com.appsql

import androidx.compose.animation.core.tween
import android.content.Context
import android.content.SharedPreferences
import android.graphics.BitmapFactory
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.PickVisualMediaRequest
import androidx.activity.result.contract.ActivityResultContracts.PickVisualMedia
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import java.io.File
import java.time.LocalDate
import java.time.YearMonth
import java.time.format.DateTimeFormatter
import java.util.Locale

private val Tinta = Color(0xFF3050A6)

@Composable
fun Avatar(version: Int, tam: Int, accion: () -> Unit) {
    val c = LocalContext.current
    val foto = remember(version) {
        val f = File(c.filesDir, "foto")
        if (f.exists()) BitmapFactory.decodeFile(f.path, BitmapFactory.Options().apply { inSampleSize = 4 })?.asImageBitmap() else null
    }
    Box(Modifier.size(tam.dp).shadow(2.dp, CircleShape).clip(CircleShape).background(Tinta).clickable(onClick = accion), Alignment.Center) {
        if (foto != null) Image(foto, "Perfil", Modifier.fillMaxSize(), contentScale = ContentScale.Crop)
        else Icon(Icons.Filled.Person, "Perfil", tint = Color.White)
    }
}

@Composable
fun Encabezado(pantalla: Int, total: Float, racha: Int, aprobados: Int, calendario: () -> Unit, perfil: () -> Unit, ajustes: () -> Unit) {
    var menu by remember { mutableStateOf(false) }
    val claro = esClaro()
    Row(Modifier.fillMaxWidth().padding(horizontal = 18.dp, vertical = 10.dp), verticalAlignment = Alignment.CenterVertically) {
        Row(Modifier.weight(1f), verticalAlignment = Alignment.CenterVertically) {
            Image(painterResource(R.drawable.simbolo), null, Modifier.size(40.dp, 29.dp))
            Text(buildAnnotatedString {
                append("Cod")
                withStyle(SpanStyle(color = Tinta)) { append("IA") }
            }, Modifier.padding(start = 8.dp), fontSize = 28.sp, fontWeight = FontWeight.Bold)
        }
        Row(
            Modifier.shadow(2.dp, RoundedCornerShape(12.dp)).clip(RoundedCornerShape(12.dp)).background(if (claro) Color(0xFFE7EEFF) else Color(0xFF1A2440))
                .clickable(onClick = calendario).size(52.dp, 34.dp), horizontalArrangement = Arrangement.Center,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Image(painterResource(R.drawable.fuego), "Calendario de racha", Modifier.size(18.dp))
            Text(" $racha", fontSize = 15.sp, fontWeight = FontWeight.Bold)
        }
        Spacer(Modifier.width(12.dp))
        Box {
            Avatar(0, 33) { menu = true }
            DropdownMenu(menu, { menu = false }) {
                DropdownMenuItem({ Text("Perfil") }, { menu = false; perfil() },
                    leadingIcon = { Icon(Icons.Filled.Person, null) })
                DropdownMenuItem({ Text("Ajustes") }, { menu = false; ajustes() },
                    leadingIcon = { Icon(Icons.Filled.Settings, null) })
            }
        }
    }
    val parte = if (pantalla == MAPA) total else aprobados / nombresNivel.size.toFloat()
    Surface(Modifier.fillMaxWidth(), color = tarjeta(), shadowElevation = 5.dp) {
        Row(Modifier.height(76.dp).padding(horizontal = 18.dp), verticalAlignment = Alignment.CenterVertically) {
            if (pantalla == LENGUAJES) Text("CURSOS", fontSize = 36.sp, fontWeight = FontWeight.Bold)
            else {
                Column(horizontalAlignment = Alignment.CenterHorizontally) {
                    Image(painterResource(R.drawable.base), null, Modifier.size(36.dp))
                    Text("SQL", fontSize = 14.sp, fontWeight = FontWeight.Bold)
                }
                Column(Modifier.weight(1f).padding(start = 18.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    Text(if (pantalla == MAPA) "APRENDIZAJE" else "ETAPA ${etapaActual.intValue + 1}", fontSize = 14.sp, fontWeight = FontWeight.Bold)
                    Avance(parte)
                }
            }
        }
    }
}

@Composable
fun tarjeta() = if (esClaro()) Color(0xFFE9EDF7) else Color(0xFF1F2838)

@Composable
fun Avance(parte: Float) {
    Row(verticalAlignment = Alignment.CenterVertically) {
        BoxWithConstraints(Modifier.weight(1f).height(11.dp).background(if (esClaro()) Color.White else Color(0xFF1A1A1A), CircleShape)) {
            val ancho by animateDpAsState(maxOf(15.dp, maxWidth * parte.coerceIn(0f, 1f)), tween(800), label = "avance")
            Box(Modifier.width(ancho).fillMaxHeight().background(Tinta, CircleShape))
        }
        Text("${(parte * 100).toInt()}%", Modifier.width(48.dp), textAlign = TextAlign.End, fontSize = 14.sp, fontWeight = FontWeight.Bold)
    }
}

@Composable
fun Tarjeta(activa: Boolean, accion: () -> Unit, modifier: Modifier = Modifier, contenido: @Composable ColumnScope.() -> Unit) {
    val forma = RoundedCornerShape(17.dp)
    Column(modifier.fillMaxWidth().shadow(5.dp, forma).clip(forma).background(tarjeta())
        .clickable(enabled = activa, onClick = accion).heightIn(min = 108.dp).padding(start = 21.dp, end = 30.dp, top = 16.dp, bottom = 16.dp),
        verticalArrangement = Arrangement.spacedBy(8.dp), content = contenido)
}

@Composable
fun Cursos(parte: Float, abrir: () -> Unit) {
    listOf("SQL", "PYTHON", "JAVASCRIPT").forEachIndexed { i, nombre ->
        Tarjeta(i == 0, abrir, Modifier.aparecer(i)) {
            Row(Modifier.padding(start = 12.dp), verticalAlignment = Alignment.CenterVertically) {
                val propio = LocalContext.current.let { it.resources.getIdentifier(if (i == 1) "python" else "javascript", "drawable", it.packageName) }
                if (i == 0) Image(painterResource(R.drawable.base), null, Modifier.size(52.dp))
                else if (propio != 0) Image(painterResource(propio), null, Modifier.size(52.dp))
                else Box(Modifier.size(52.dp).background(Tinta, RoundedCornerShape(16.dp)), Alignment.Center) {
                    Text(if (i == 1) "Py" else "JS", color = Color.White, fontSize = 22.sp, fontWeight = FontWeight.Bold)
                }
                Text(nombre, Modifier.padding(start = 20.dp), fontSize = 34.sp, maxLines = 1, softWrap = false, fontWeight = FontWeight.Bold)
            }
            Box(Modifier.padding(start = 10.dp)) { Avance(if (i == 0) parte else 0f) }
        }
    }
}

@Composable
fun Etapas(p: SharedPreferences, abrir: (Int) -> Unit) {
    guia.forEachIndexed { i, e ->
        val libre = i == 0 || p.getInt("e${i - 1}", 0) > guia[i - 1].niveles.size
        val gris = if (libre) MaterialTheme.colorScheme.onBackground else Color.Gray
        Tarjeta(libre, { abrir(i) }, Modifier.aparecer(i)) {
            Text("ETAPA ${i + 1}", fontSize = 14.sp, fontWeight = FontWeight.Bold, color = gris)
            Text(e.titulo, fontSize = 14.sp, fontWeight = FontWeight.Bold, color = gris)
            Box(Modifier.padding(start = 10.dp)) { Avance(p.getInt("e$i", 0) / (e.niveles.size + 1f)) }
        }
    }
}

@Composable
fun BarraInferior(actual: Int, ir: (Int) -> Unit) {
    Row(
        Modifier.padding(start = 16.dp, end = 16.dp, top = 8.dp, bottom = 20.dp).fillMaxWidth().height(60.dp)
            .shadow(5.dp, RoundedCornerShape(17.dp)).background(Tinta, RoundedCornerShape(17.dp))
            .padding(horizontal = 10.dp, vertical = 3.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        listOf(RUTA to "APRENDE", MAPA to "ETAPAS", LENGUAJES to "CURSOS").forEach { (destino, nombre) ->
            val forma = RoundedCornerShape(27.dp)
            Box(
                Modifier.weight(1f).fillMaxHeight()
                    .then(if (actual == destino) Modifier.shadow(3.dp, forma).background(Tinta, forma) else Modifier)
                    .clip(forma).clickable { ir(destino) },
                contentAlignment = Alignment.Center
            ) { Text(nombre, color = Color.White, fontSize = 14.sp, fontWeight = FontWeight.Bold) }
        }
    }
}

fun diasDeRacha(p: SharedPreferences): Set<Long> {
    val guardados = p.getStringSet("dias", emptySet())!!.map { it.toLong() }.toSet()
    val ultimo = p.getLong("dia", 0L)
    return guardados + (0 until p.getInt("racha", 0)).map { ultimo - it }
}

@Composable
fun Calendario(p: SharedPreferences) {
    var mes by remember { mutableStateOf(YearMonth.now()) }
    val dias = remember { diasDeRacha(p) }
    Text("Tu racha: ${rachaActual(p)}", style = MaterialTheme.typography.headlineMedium)
    Surface(Modifier.fillMaxWidth(), RoundedCornerShape(24.dp),
        color = if (esClaro()) Color(0xFFE9EDF7) else Color(0xFF1F2838), shadowElevation = 8.dp) {
        Column(Modifier.padding(12.dp)) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                TextButton({ mes = mes.minusMonths(1) }) { Text("<", color = MaterialTheme.colorScheme.onSurface) }
                Text(mes.format(DateTimeFormatter.ofPattern("MMMM yyyy", Locale("es"))),
                    Modifier.weight(1f), textAlign = TextAlign.Center, fontWeight = FontWeight.Bold)
                TextButton({ mes = mes.plusMonths(1) }) { Text(">", color = MaterialTheme.colorScheme.onSurface) }
            }
            val hueco = mes.atDay(1).dayOfWeek.value - 1
            val celdas = listOf("L", "M", "X", "J", "V", "S", "D") + List(hueco) { "" } +
                (1..mes.lengthOfMonth()).map { "$it" }
            celdas.chunked(7).forEachIndexed { fila, semana ->
                Row {
                    (semana + List(7 - semana.size) { "" }).forEach { t ->
                        val fecha = if (fila > 0 || t.toIntOrNull() != null) t.toIntOrNull()?.let { mes.atDay(it) } else null
                        val marcado = fecha != null && fecha.toEpochDay() in dias
                        Box(Modifier.weight(1f).aspectRatio(1f).padding(3.dp)
                            .background(if (marcado) Tinta else Color.Transparent, RoundedCornerShape(12.dp)), Alignment.Center) {
                            Text(t, color = if (marcado) Color.White else MaterialTheme.colorScheme.onSurface,
                                fontWeight = if (fecha == LocalDate.now()) FontWeight.Black else null)
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun Perfil(p: SharedPreferences, aprobados: Int) {
    val c: Context = LocalContext.current
    var version by remember { mutableIntStateOf(0) }
    var nombre by remember { mutableStateOf(p.getString("nombre", "")!!) }
    val elegir = rememberLauncherForActivityResult(PickVisualMedia()) { uri ->
        if (uri != null) {
            c.contentResolver.openInputStream(uri)?.use { entrada ->
                File(c.filesDir, "foto").outputStream().use { entrada.copyTo(it) }
            }
            version++
        }
    }
    val abrir = { elegir.launch(PickVisualMediaRequest(PickVisualMedia.ImageOnly)) }
    Text("Perfil", style = MaterialTheme.typography.headlineMedium)
    Avatar(version, 120, abrir)
    TextButton(abrir) { Text("Cambiar foto", color = MaterialTheme.colorScheme.onBackground) }
    OutlinedTextField(nombre, { nombre = it; p.edit().putString("nombre", it).apply() },
        Modifier.fillMaxWidth(), label = { Text("Nombre") })
    Text("Racha actual: ${rachaActual(p)}")
    Text("Niveles aprobados: $aprobados de ${nombresNivel.size}")
}

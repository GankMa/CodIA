package com.appsql

import android.media.AudioManager
import android.media.ToneGenerator
import androidx.compose.animation.*
import androidx.compose.animation.animateColorAsState
import androidx.compose.foundation.Image
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.SpanStyle
import androidx.compose.material.icons.filled.Info
import androidx.compose.foundation.verticalScroll
import androidx.compose.foundation.clickable
import androidx.compose.material.icons.filled.Clear
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.foundation.border
import androidx.compose.animation.core.*
import androidx.compose.foundation.background
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Check
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

@Composable
private fun banda() = if (esClaro()) Color(0xFFE9EDF7) else Color(0xFF1F2838)

private val Reservadas = Regex("\\b(SELECT|FROM|WHERE|AND|OR|NOT|IN|IS|NULL|LIKE|BETWEEN|DISTINCT|ORDER|GROUP|BY|HAVING|LIMIT|OFFSET|AS|ON|JOIN|INNER|LEFT|RIGHT|FULL|CROSS|OUTER|UNION|ALL|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|ALTER|DROP|TABLE|VIEW|INDEX|PRIMARY|FOREIGN|KEY|REFERENCES|CASE|WHEN|THEN|ELSE|END|COUNT|SUM|AVG|MIN|MAX|COALESCE|NULLIF|ASC|DESC|EXISTS|WITH|OVER|PARTITION|BEGIN|COMMIT|ROLLBACK|GRANT|REVOKE)\\b")

@Composable
private fun azulClave() = if (esClaro()) Color(0xFF3050A6) else Color(0xFF7EA6FF)

@Composable
private fun colorear(t: String): AnnotatedString {
    val azul = azulClave()
    return buildAnnotatedString {
        append(t)
        Reservadas.findAll(t).forEach {
            addStyle(SpanStyle(color = azul, fontWeight = FontWeight.Bold), it.range.first, it.range.last + 1)
        }
    }
}

private fun rellenar(t: String, puestas: List<String>) =
    Regex("\\{(\\d+)\\}").replace(t) { puestas.getOrNull(it.groupValues[1].toInt()) ?: "\u00A0\u00A0\u00A0\u00A0" }

@Composable
private fun script(t: String, puestas: List<String>): AnnotatedString {
    val base = colorear(rellenar(t, puestas))
    val hueco = Color(0xFF3050A6)
    return buildAnnotatedString {
        append(base)
        var n = 0
        Regex("\u00A0{4}").findAll(base.text).forEach {
            addStyle(SpanStyle(background = hueco.copy(alpha = if (n++ == 0) 0.9f else 0.4f)), it.range.first, it.range.last + 1)
        }
    }
}

@Composable
private fun Parrafo(texto: String) {
    val fondo = Color(0xFF3050A6).copy(alpha = 0.35f)
    val clave = azulClave()
    Text(buildAnnotatedString {
        var fin = 0
        Regex("\\b[A-Z_]{3,}\\b").findAll(texto).forEach {
            append(texto.substring(fin, it.range.first))
            withStyle(SpanStyle(fontFamily = FontFamily.Monospace, background = fondo, color = clave)) { append(it.value) }
            fin = it.range.last + 1
        }
        append(texto.substring(fin))
    }, Modifier.padding(horizontal = 16.dp, vertical = 10.dp), fontSize = 17.sp, lineHeight = 26.sp)
}

@Composable
private fun Barra(titulo: String) {
    Text(titulo, Modifier.fillMaxWidth().background(banda()).padding(horizontal = 24.dp, vertical = 16.dp),
        fontSize = 13.sp, fontWeight = FontWeight.Bold)
}

@Composable
private fun Tabla(columnas: List<String>, filas: List<List<String>>, puestas: List<String> = emptyList()) {
    val linea = Color(0xFF3050A6).copy(alpha = 0.55f)
    val pesos = columnas.indices.map { c -> (filas + listOf(columnas)).maxOf { it[c].length }.coerceIn(5, 18) }
    BoxWithConstraints {
        val minimo = (pesos.sum() * 10 + columnas.size * 24).dp
        Column(Modifier.horizontalScroll(rememberScrollState()).width(maxOf(maxWidth, minimo))) {
            (listOf(columnas) + filas).forEachIndexed { i, fila ->
                Row(Modifier.height(IntrinsicSize.Min)) {
                    fila.forEachIndexed { c, celda ->
                        Text(rellenar(celda, puestas), Modifier.weight(pesos[c].toFloat()).fillMaxHeight().border(0.5.dp, linea)
                            .padding(horizontal = 12.dp, vertical = 11.dp),
                            fontSize = if (i == 0) 12.sp else 15.sp, fontWeight = if (i == 0) FontWeight.Bold else null)
                    }
                }
            }
        }
    }
}

private fun nombreTabla(sql: String) = Regex("(FROM|INTO|UPDATE|TABLE) (\\w+)").find(sql)?.groupValues?.get(2) ?: "Tabla"

@Composable
private fun Codigo(texto: AnnotatedString) {
    Barra("script.sql")
    Text(texto, Modifier.fillMaxWidth().background(if (esClaro()) Color(0xFFF5F6FA) else Color(0xFF141824))
        .padding(16.dp), fontFamily = FontFamily.Monospace, fontSize = 15.sp, lineHeight = 24.sp)
}

@Composable
private fun ColumnScope.Pagina(contenido: @Composable ColumnScope.() -> Unit) {
    Column(Modifier.fillMaxWidth().weight(1f).verticalScroll(rememberScrollState()), content = contenido)
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun Practica(nivel: Int, salir: () -> Unit, aprobar: () -> Unit) {
    val etapa = guia[etapaActual.intValue]
    val leccion = etapa.niveles.getOrNull(nivel)
    val ctx = LocalContext.current
    val volumen = remember { ctx.getSharedPreferences("progreso", 0).getInt("volumen", 70) }
    val tono = remember { ToneGenerator(AudioManager.STREAM_MUSIC, volumen) }
    DisposableEffect(Unit) { onDispose { tono.release() } }

    var ronda by remember { mutableIntStateOf(0) }
    val lista = remember { leccion?.actividades ?: etapa.niveles.flatMap { it.actividades.take(2) } }
    val lecturas = if (leccion == null) 0 else 3
    var paso by remember { mutableIntStateOf(0) }
    var aciertos by remember { mutableIntStateOf(0) }
    val total = lecturas + lista.size
    val avance by animateFloatAsState(paso / total.toFloat(), spring(Spring.DampingRatioMediumBouncy), label = "avance")
    var ayuda by remember { mutableStateOf(false) }

    Column(Modifier.fillMaxSize()) {
        Row(Modifier.fillMaxWidth().background(banda()).padding(horizontal = 6.dp, vertical = 8.dp),
            verticalAlignment = Alignment.CenterVertically) {
            IconButton(salir) { Icon(Icons.Filled.Close, "Salir") }
            LinearProgressIndicator(progress = { avance.coerceIn(0f, 1f) },
                modifier = Modifier.weight(1f).padding(horizontal = 10.dp).height(10.dp),
                color = Color(0xFF3050A6), gapSize = 0.dp, drawStopIndicator = {})
            IconButton({ ayuda = !ayuda }, enabled = leccion != null) {
                Image(painterResource(R.drawable.bandera), "¿Necesitas ayuda?", Modifier.size(26.dp))
            }
        }
        AnimatedVisibility(ayuda && leccion != null) {
            Column(Modifier.fillMaxWidth().background(banda()).padding(bottom = 6.dp)) {
                Text("¿Necesitas ayuda?", Modifier.padding(start = 16.dp, top = 10.dp), fontWeight = FontWeight.Bold)
                Parrafo(leccion?.simple ?: "")
            }
        }

        AnimatedContent(ronda to paso, modifier = Modifier.weight(1f), label = "paso", transitionSpec = {
            (slideInHorizontally(spring(stiffness = Spring.StiffnessMediumLow)) { it } + fadeIn()) togetherWith
                (slideOutHorizontally { -it } + fadeOut())
        }) { (_, n) ->
            Column(Modifier.fillMaxSize()) {
                if (n < lecturas && leccion != null) {
                    Pagina {
                        if (n == 0) {
                            Text(leccion.titulo, Modifier.padding(16.dp), style = MaterialTheme.typography.headlineSmall)
                            Parrafo(leccion.intro)
                        } else if (n == 1) {
                            Parrafo(leccion.simple)
                            Barra(nombreTabla(leccion.sql))
                            Tabla(leccion.columnas, leccion.filas)
                        } else {
                            Parrafo(leccion.nota)
                            Codigo(colorear(leccion.sql))
                        }
                    }
                    Column(Modifier.padding(16.dp)) { Boton("Continuar") { if (paso == n) paso++ } }
                } else if (n >= total) {
                    val nota = aciertos * 100 / lista.size
                    Pagina {
                        val cuenta = remember { Animatable(0f) }
                        LaunchedEffect(Unit) { cuenta.animateTo(nota.toFloat(), tween(900)) }
                        Text("${cuenta.value.toInt()}%", Modifier.padding(20.dp), fontSize = 64.sp, fontWeight = FontWeight.Bold)
                        Parrafo("$aciertos de ${lista.size} correctas. " + if (nota >= 60) "Aprobado." else "Necesitas 60% para aprobar.")
                    }
                    Column(Modifier.padding(16.dp)) {
                        if (nota >= 60) Boton("Continuar", accion = salir)
                        else Boton("Reintentar") { aciertos = 0; paso = lecturas; ronda++ }
                    }
                } else {
                    val p = lista[n - lecturas]
                    var puestas by remember { mutableStateOf(listOf<String>()) }
                    var revisada by remember { mutableStateOf(false) }
                    val eleccion = p.huecos.isEmpty()
                    val opciones = remember { (if (eleccion) p.opciones else p.fichas).shuffled() }
                    val cuantos = maxOf(1, p.huecos.size)
                    val bien = puestas.size == cuantos && if (eleccion) puestas[0] == p.respuesta
                        else puestas.indices.all { k -> p.huecos[k].any { it.equals(puestas[k], ignoreCase = true) } }

                    Pagina {
                        Parrafo(p.texto)
                        if (eleccion) {
                            Row(Modifier.padding(start = 16.dp, top = 14.dp, bottom = 6.dp), verticalAlignment = Alignment.CenterVertically) {
                                Icon(Icons.Filled.Info, null, tint = Color.Gray)
                                Text("  Elige la respuesta correcta", color = Color.Gray)
                            }
                            opciones.forEach { o ->
                                val marcada = o in puestas
                                val fondoOpcion by animateColorAsState(if (marcada) Color(0xFF3050A6) else banda(), tween(220), label = "opcion")
                                Text(o, Modifier.padding(horizontal = 16.dp, vertical = 5.dp).fillMaxWidth()
                                    .clip(RoundedCornerShape(12.dp))
                                    .background(fondoOpcion)
                                    .clickable(!revisada) { puestas = listOf(o) }.padding(16.dp),
                                    fontSize = 17.sp, color = if (marcada) Color.White else MaterialTheme.colorScheme.onBackground)
                            }
                        } else {
                            Row(Modifier.padding(16.dp), verticalAlignment = Alignment.CenterVertically) {
                                Icon(Icons.Filled.Info, null, tint = Color.Gray)
                                Text("  Toca el código abajo", color = Color.Gray)
                            }
                            if (leccion != null) {
                                Barra(nombreTabla(p.codigo.ifEmpty { leccion.sql }))
                                Tabla(leccion.columnas, leccion.filas)
                            }
                            if (p.codigo.isNotEmpty()) Codigo(script(p.codigo, puestas))
                            if (p.columnas.isNotEmpty()) {
                                Barra("Resultado")
                                Tabla(p.columnas, p.filas, puestas)
                            }
                        }
                    }
                    Column(Modifier.fillMaxWidth().background(banda()).padding(16.dp).animateContentSize(),
                        verticalArrangement = Arrangement.spacedBy(10.dp)) {
                        val comprobar: () -> Unit = {
                            if (!revisada) {
                                revisada = true
                                if (bien) aciertos++
                                if (volumen > 0) tono.startTone(if (bien) ToneGenerator.TONE_PROP_ACK else ToneGenerator.TONE_PROP_NACK)
                                if (n == total - 1 && aciertos * 100 / lista.size >= 60) aprobar()
                            }
                        }
                        if (!revisada && eleccion) Boton("Enviar", puestas.size == cuantos, comprobar)
                        else if (!revisada) {
                            Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                                IconButton({ puestas = emptyList() }) { Icon(Icons.Filled.Refresh, "Reiniciar") }
                                IconButton({ puestas = puestas.dropLast(1) }) { Icon(Icons.Filled.Clear, "Borrar") }
                                Spacer(Modifier.weight(1f))
                                Relieve(Modifier.size(64.dp, 58.dp), RoundedCornerShape(16.dp), puestas.size == cuantos, comprobar) {
                                    Icon(Icons.Filled.Check, "Enviar", tint = Color.White)
                                }
                            }
                            FlowRow(Modifier.fillMaxWidth().heightIn(max = 150.dp).verticalScroll(rememberScrollState()),
                                horizontalArrangement = Arrangement.spacedBy(10.dp, Alignment.CenterHorizontally),
                                verticalArrangement = Arrangement.spacedBy(8.dp)) {
                                opciones.forEach { o ->
                                    Relieve(Modifier.widthIn(min = 64.dp), RoundedCornerShape(10.dp), true,
                                        { if (puestas.size < cuantos) puestas = puestas + o }) {
                                        Text(o, Modifier.padding(8.dp), fontFamily = FontFamily.Monospace,
                                            color = if (Reservadas.containsMatchIn(o)) Color(0xFFB8CCFF) else Color.White,
                                            fontWeight = if (Reservadas.containsMatchIn(o)) FontWeight.Black else null)
                                    }
                                }
                            }
                        } else {
                            val correcta = if (eleccion) p.respuesta else p.huecos.joinToString(" | ") { it[0] }
                            Text(if (bien) "Correcto. ${p.explicacion}" else "Incorrecto. Respuesta: $correcta. ${p.explicacion}",
                                fontWeight = FontWeight.Bold, modifier = Modifier.aparecer())
                            Boton("Continuar") { if (paso == n) paso++ }
                        }
                    }
                }
            }
        }
    }
}

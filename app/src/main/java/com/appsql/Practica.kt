package com.appsql

import android.media.AudioManager
import android.media.ToneGenerator
import androidx.compose.animation.*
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

@Composable
private fun Barra(titulo: String) {
    Text(titulo, Modifier.fillMaxWidth().background(banda()).padding(horizontal = 24.dp, vertical = 18.dp),
        fontSize = 13.sp, fontWeight = FontWeight.Bold)
}

@Composable
private fun Tabla(etapa: Etapa) {
    val linea = Color(0xFF3050A6).copy(alpha = 0.5f)
    Column(Modifier.horizontalScroll(rememberScrollState())) {
        (listOf(etapa.columnas) + etapa.filas).forEachIndexed { i, fila ->
            Row(Modifier.height(IntrinsicSize.Min)) {
                fila.forEach {
                    Text(it, Modifier.width(140.dp).fillMaxHeight().border(0.5.dp, linea).padding(horizontal = 14.dp, vertical = 10.dp),
                        fontSize = if (i == 0) 13.sp else 16.sp, fontWeight = if (i == 0) FontWeight.Bold else null)
                }
            }
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun Practica(nivel: Int, salir: () -> Unit, aprobar: () -> Unit) {
    val etapa = guia[etapaActual.intValue]
    val lectura = nivel == 0
    val examen = nivel == etapa.niveles.size + 1
    val ctx = LocalContext.current
    val volumen = remember { ctx.getSharedPreferences("progreso", 0).getInt("volumen", 70) }
    val tono = remember { ToneGenerator(AudioManager.STREAM_MUSIC, volumen) }
    DisposableEffect(Unit) { onDispose { tono.release() } }

    var ronda by remember { mutableIntStateOf(0) }
    val lista = remember(ronda) {
        if (examen) etapa.examen
        else if (lectura) emptyList() else listOf(etapa.niveles[nivel - 1])
    }
    var leido by remember { mutableStateOf(examen) }
    var indice by remember(ronda) { mutableIntStateOf(0) }
    var aciertos by remember(ronda) { mutableIntStateOf(0) }
    val avance by animateFloatAsState(indice / maxOf(1, lista.size).toFloat(), spring(Spring.DampingRatioMediumBouncy), label = "avance")

    Row(Modifier.fillMaxWidth().background(banda()).padding(horizontal = 10.dp, vertical = 10.dp), verticalAlignment = Alignment.CenterVertically) {
        IconButton(salir) { Icon(Icons.Filled.Close, "Salir") }
        LinearProgressIndicator(progress = { avance.coerceIn(0f, 1f) }, modifier = Modifier.weight(1f).height(10.dp).padding(end = 0.dp),
            color = Color(0xFF3050A6), gapSize = 0.dp, drawStopIndicator = {})
        Spacer(Modifier.width(16.dp))
    }

    if (!leido) {
        Column(Modifier.fillMaxWidth().padding(20.dp), verticalArrangement = Arrangement.spacedBy(14.dp)) {
            if (lectura) {
                Text("Introducción y ejemplo", style = MaterialTheme.typography.headlineSmall)
                Text(etapa.titulo, fontWeight = FontWeight.Bold)
                Text(etapa.intro, fontSize = 17.sp, lineHeight = 27.sp)
            } else {
                val l = etapa.niveles[nivel - 1]
                Text(l.titulo, style = MaterialTheme.typography.headlineSmall)
                Text(l.explicacion, fontSize = 17.sp, lineHeight = 27.sp)
                Text("En palabras simples", fontWeight = FontWeight.Bold)
                Text(l.simple, fontSize = 17.sp, lineHeight = 27.sp)
            }
        }
        if (lectura) {
            Barra("Tabla de ejemplo")
            Tabla(etapa)
            Barra("script.sql")
            Text(etapa.sql, Modifier.padding(20.dp), fontFamily = FontFamily.Monospace, fontSize = 14.sp)
            Text(etapa.explica, Modifier.padding(horizontal = 20.dp), fontSize = 17.sp, lineHeight = 27.sp)
        }
        Column(Modifier.padding(20.dp)) {
            Boton(if (lectura) "Continuar" else "Hacer el ejercicio") {
                if (lectura) { aprobar(); salir() } else leido = true
            }
        }
        return
    }

    AnimatedContent(ronda to indice, label = "pregunta", transitionSpec = {
        (slideInHorizontally(spring(stiffness = Spring.StiffnessMediumLow)) { it } + fadeIn() + scaleIn(initialScale = 0.9f)) togetherWith
            (slideOutHorizontally { -it } + fadeOut())
    }) { (_, n) ->
        Column(Modifier.fillMaxWidth().animateContentSize()) {
            if (n >= lista.size) Column(Modifier.padding(20.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
                val nota = aciertos * 100 / lista.size
                val cuenta = remember { Animatable(0f) }
                LaunchedEffect(Unit) { cuenta.animateTo(nota.toFloat(), tween(900)) }
                Text("${cuenta.value.toInt()}%", fontSize = 64.sp, fontWeight = FontWeight.Bold)
                Text("$aciertos de ${lista.size} correctas. " + if (nota >= 60) "Aprobado." else "Necesitas 60% para aprobar.")
                if (nota >= 60) Boton("Continuar", accion = salir) else Boton("Reintentar") { ronda++ }
            } else {
                val p = lista[n]
                var elegida by remember { mutableStateOf("") }
                var revisada by remember { mutableStateOf(false) }
                var ayuda by remember { mutableStateOf(false) }
                var antes by remember { mutableStateOf("") }
                val opciones = remember { p.opciones.shuffled() }
                val bien = elegida.trim().equals(p.respuesta.trim(), ignoreCase = true)
                val tinta = MaterialTheme.colorScheme.onBackground
                val linea = Color(0xFF3050A6).copy(alpha = 0.5f)

                Column(Modifier.padding(horizontal = 20.dp, vertical = 22.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text(p.texto.replace("__", "_____"), fontSize = 18.sp, lineHeight = 28.sp)
                    if (p.simple.isNotEmpty()) {
                        TextButton({ ayuda = !ayuda }) { Text("No entendí", color = tinta) }
                        AnimatedVisibility(ayuda) { Text(p.simple) }
                    }
                }
                if (!examen) {
                    Barra("Tabla de ejemplo")
                    Tabla(etapa)
                }
                Barra("script.sql")
                Column(Modifier.fillMaxWidth().background(if (esClaro()) Color(0xFFF5F6FA) else Color(0xFF151821))
                    .padding(horizontal = 20.dp, vertical = 16.dp)) {
                    if (!examen) Text(etapa.sql, fontFamily = FontFamily.Monospace, fontSize = 15.sp)
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Text("-- respuesta: ", fontFamily = FontFamily.Monospace)
                        AnimatedContent(elegida, label = "hueco") { v ->
                            if (v.isEmpty()) Row(horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                                repeat(4) { Box(Modifier.size(18.dp, 24.dp).background(linea, RoundedCornerShape(3.dp))) }
                            } else Text(v, fontFamily = FontFamily.Monospace, fontWeight = FontWeight.Bold)
                        }
                    }
                }
                Column(Modifier.fillMaxWidth().background(banda()).padding(16.dp), verticalArrangement = Arrangement.spacedBy(16.dp)) {
                    if (!revisada) Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                        IconButton({ elegida = antes; antes = "" }) { Icon(Icons.Filled.Refresh, "Deshacer") }
                        IconButton({ antes = elegida; elegida = "" }) { Icon(Icons.Filled.Clear, "Borrar") }
                        Spacer(Modifier.weight(1f))
                        Relieve(Modifier.size(64.dp, 60.dp), RoundedCornerShape(16.dp), elegida.isNotBlank(), {
                            if (!revisada) {
                                revisada = true
                                if (bien) aciertos++
                                if (volumen > 0) tono.startTone(if (bien) ToneGenerator.TONE_PROP_ACK else ToneGenerator.TONE_PROP_NACK)
                                if (n == lista.size - 1 && aciertos * 100 / lista.size >= 60) aprobar()
                            }
                        }) { Icon(Icons.Filled.Check, "Comprobar", tint = Color.White) }
                    }
                    if (opciones.isEmpty()) OutlinedTextField(elegida, { elegida = it }, Modifier.fillMaxWidth(), readOnly = revisada)
                    else FlowRow(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(10.dp, Alignment.CenterHorizontally),
                        verticalArrangement = Arrangement.spacedBy(8.dp)) {
                        opciones.forEach { o ->
                            Relieve(Modifier.widthIn(min = 64.dp), RoundedCornerShape(10.dp), !revisada, { antes = elegida; elegida = o }) {
                                Text(o, Modifier.padding(horizontal = 10.dp, vertical = 8.dp), fontFamily = FontFamily.Monospace,
                                    color = if (revisada) Color.Gray else Color.White)
                            }
                        }
                    }
                }
                AnimatedVisibility(revisada, enter = slideInVertically { it } + fadeIn()) {
                    Column(Modifier.padding(20.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                        Text(if (bien) "Correcto. ${p.explicacion}" else "Incorrecto. Respuesta: ${p.respuesta}. ${p.explicacion}",
                            fontWeight = FontWeight.Bold)
                        Boton("Continuar") { if (indice == n) indice++ }
                    }
                }
            }
        }
    }
}

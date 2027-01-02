package com.appsql

import androidx.compose.animation.core.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.composed
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.unit.dp

/** Entrada suave y escalonada: sube y aparece. */
fun Modifier.aparecer(orden: Int = 0): Modifier = composed {
    val avance = remember { Animatable(0f) }
    LaunchedEffect(Unit) {
        avance.animateTo(1f, tween(320, delayMillis = minOf(orden, 8) * 45, easing = FastOutSlowInEasing))
    }
    graphicsLayer {
        alpha = avance.value
        translationY = (1f - avance.value) * 24.dp.toPx()
    }
}

/** Pulso leve para señalar el nivel disponible. */
fun Modifier.latir(activo: Boolean): Modifier = if (!activo) this else composed {
    val escala by rememberInfiniteTransition(label = "latido").animateFloat(
        1f, 1.08f, infiniteRepeatable(tween(850, easing = FastOutSlowInEasing), RepeatMode.Reverse), label = "escala")
    graphicsLayer { scaleX = escala; scaleY = escala }
}

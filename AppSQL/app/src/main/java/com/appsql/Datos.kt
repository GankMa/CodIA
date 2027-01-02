package com.appsql

import android.content.Context
import androidx.compose.runtime.mutableIntStateOf
import org.json.JSONArray
import org.json.JSONObject

class Pregunta(val titulo: String, val texto: String, val opciones: List<String>, val respuesta: String,
    val explicacion: String, val simple: String)
class Etapa(val titulo: String, val sql: String, val columnas: List<String>, val filas: List<List<String>>,
    val niveles: List<Pregunta>, val examen: List<Pregunta>,
    val intro: String, val explica: String)

var guia: List<Etapa> = emptyList()
val etapaActual = mutableIntStateOf(0)
val etapas get() = guia.map { it.titulo }
val nombresNivel get() =
    listOf("Introducción y ejemplo") + guia[etapaActual.intValue].niveles.map { it.titulo } + "Evaluación del capítulo"

private fun JSONArray.textos() = List(length()) { getString(it) }
private fun JSONArray.preguntas() = List(length()) { getJSONObject(it) }.map { p: JSONObject ->
    Pregunta(p.getString("t"), p.getString("q"), p.getJSONArray("o").textos(), p.getString("a"),
        p.optString("ok"), p.optString("s"))
}

fun cargar(c: Context) {
    val datos = JSONArray(c.assets.open("guia.json").bufferedReader().use { it.readText() })
    guia = List(datos.length()) { datos.getJSONObject(it) }.map { e ->
        val filas = e.getJSONArray("rows")
        Etapa(e.getString("t"), e.getString("sql"), e.getJSONArray("cols").textos(),
            List(filas.length()) { filas.getJSONArray(it).textos() },
            e.getJSONArray("n").preguntas(), e.getJSONArray("x").preguntas(), e.getString("intro"), e.getString("explica"))
    }
}

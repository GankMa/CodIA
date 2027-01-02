package com.appsql

import android.content.Context
import androidx.compose.runtime.mutableIntStateOf
import org.json.JSONArray
import org.json.JSONObject

class Actividad(val texto: String, val codigo: String, val opciones: List<String>, val respuesta: String,
    val huecos: List<List<String>>, val fichas: List<String>, val columnas: List<String>,
    val filas: List<List<String>>, val explicacion: String)
class Nivel(val titulo: String, val intro: String, val sql: String, val nota: String, val simple: String,
    val columnas: List<String>, val filas: List<List<String>>, val actividades: List<Actividad>)
class Etapa(val titulo: String, val niveles: List<Nivel>)

var guia: List<Etapa> = emptyList()
val etapaActual = mutableIntStateOf(0)
val nombresNivel get() = guia[etapaActual.intValue].niveles.map { it.titulo } + "Evaluación del capítulo"

private fun JSONArray?.textos() = if (this == null) emptyList() else List(length()) { getString(it) }
private fun JSONArray?.tabla() = if (this == null) emptyList() else List(length()) { getJSONArray(it).textos() }
private fun <T> JSONArray.objetos(f: (JSONObject) -> T) = List(length()) { f(getJSONObject(it)) }

fun cargar(c: Context) {
    val datos = JSONArray(c.assets.open("guia.json").bufferedReader().use { it.readText() })
    guia = datos.objetos { e ->
        Etapa(e.getString("t"), e.getJSONArray("n").objetos { n ->
            Nivel(n.getString("t"), n.getString("intro"), n.getString("sql"), n.getString("nota"), n.getString("simple"),
                n.getJSONArray("cols").textos(), n.getJSONArray("rows").tabla(),
                n.getJSONArray("a").objetos { a ->
                    val h = a.optJSONArray("h")
                    Actividad(a.getString("q"), a.optString("c"), a.optJSONArray("o").textos(), a.optString("a"),
                        h.tabla(), a.optJSONArray("f").textos(), a.optJSONArray("oc").textos(),
                        a.optJSONArray("or").tabla(), a.optString("ok"))
                })
        })
    }
}

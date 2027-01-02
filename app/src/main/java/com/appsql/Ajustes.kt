package com.appsql

import android.Manifest
import android.app.*
import android.content.*
import android.content.pm.PackageManager
import android.os.Build
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import java.time.LocalDate
import java.util.Calendar

fun programar(c: Context, activo: Boolean) {
    val alarmas = c.getSystemService(AlarmManager::class.java)
    val aviso = PendingIntent.getBroadcast(c, 1, Intent(c, Recordatorio::class.java), PendingIntent.FLAG_IMMUTABLE)
    if (!activo) return alarmas.cancel(aviso)
    val hora = Calendar.getInstance().apply {
        set(Calendar.HOUR_OF_DAY, 19); set(Calendar.MINUTE, 0); set(Calendar.SECOND, 0)
        if (timeInMillis <= System.currentTimeMillis()) add(Calendar.DAY_OF_YEAR, 1)
    }
    alarmas.setInexactRepeating(AlarmManager.RTC_WAKEUP, hora.timeInMillis, AlarmManager.INTERVAL_DAY, aviso)
}

class Recordatorio : BroadcastReceiver() {
    override fun onReceive(c: Context, i: Intent) {
        val p = c.getSharedPreferences("progreso", Context.MODE_PRIVATE)
        if (i.action == Intent.ACTION_BOOT_COMPLETED) return programar(c, p.getBoolean("avisos", false))
        if (p.getLong("dia", 0L) == LocalDate.now().toEpochDay()) return
        val gestor = c.getSystemService(NotificationManager::class.java)
        gestor.createNotificationChannel(NotificationChannel("racha", "Recordatorios", NotificationManager.IMPORTANCE_DEFAULT))
        val abrir = PendingIntent.getActivity(c, 0, Intent(c, MainActivity::class.java), PendingIntent.FLAG_IMMUTABLE)
        gestor.notify(1, Notification.Builder(c, "racha").setSmallIcon(R.drawable.fuego)
            .setContentTitle("CodIA").setContentText("Haz tu lección de hoy para cuidar tu racha")
            .setContentIntent(abrir).setAutoCancel(true).build())
    }
}

@Composable
fun Ajustes(p: SharedPreferences, claro: Boolean, cambiarFondo: (Boolean) -> Unit) {
    val c = LocalContext.current
    var volumen by remember { mutableFloatStateOf(p.getInt("volumen", 70).toFloat()) }
    var avisos by remember { mutableStateOf(p.getBoolean("avisos", false)) }

    fun guardarAvisos(v: Boolean) {
        avisos = v
        p.edit().putBoolean("avisos", v).apply()
        programar(c, v)
    }
    val permiso = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { guardarAvisos(it) }

    Text("Configuración", style = MaterialTheme.typography.headlineMedium)
    Text("Volumen: ${volumen.toInt()}%")
    Slider(volumen, { volumen = it }, valueRange = 0f..100f,
        onValueChangeFinished = { p.edit().putInt("volumen", volumen.toInt()).apply() })
    Row(Modifier.fillMaxWidth(), Arrangement.SpaceBetween, Alignment.CenterVertically) {
        Column(Modifier.weight(1f)) {
            Text("Notificaciones")
            Text("Recordatorio diario cerca de las 7 p. m.", style = MaterialTheme.typography.bodySmall)
        }
        Switch(avisos, { v ->
            if (v && Build.VERSION.SDK_INT >= 33 &&
                c.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED)
                permiso.launch(Manifest.permission.POST_NOTIFICATIONS)
            else guardarAvisos(v)
        })
    }
    Row(Modifier.fillMaxWidth(), Arrangement.SpaceBetween, Alignment.CenterVertically) {
        Text("Fondo claro")
        Switch(claro, cambiarFondo)
    }
}

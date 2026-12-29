package com.studio12ai.app

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

private val Navy = Color(0xFF071426)
private val Panel = Color(0xFF10243D)
private val Neon = Color(0xFF25B8FF)

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { StudioApp() }
    }
}

@Composable
fun StudioApp() {
    var selected by remember { mutableStateOf("Início") }
    val tabs = listOf("Início", "Projetos", "Agentes", "Criar vídeo", "Ajustes")
    MaterialTheme(colorScheme = darkColorScheme(
        primary = Neon, background = Navy, surface = Panel,
        onBackground = Color.White, onSurface = Color.White
    )) {
        Scaffold(containerColor = Navy, bottomBar = {
            NavigationBar(containerColor = Panel) {
                tabs.forEach { tab ->
                    NavigationBarItem(
                        selected = selected == tab,
                        onClick = { selected = tab },
                        icon = { Text(when(tab) { "Início" -> "⌂"; "Projetos" -> "▣"; "Agentes" -> "✦"; "Criar vídeo" -> "▶"; else -> "⚙" }, fontSize = 18.sp) },
                        label = { Text(tab, fontSize = 9.sp) }
                    )
                }
            }
        }) { padding ->
            Column(Modifier.fillMaxSize().background(Brush.verticalGradient(listOf(Navy, Color(0xFF0B1D34)))).padding(padding).padding(20.dp)) {
                Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    StudioLogo()
                    Column {
                        Text("STUDIO 12 AI", color = Neon, fontSize = 13.sp, fontWeight = FontWeight.Bold, letterSpacing = 3.sp)
                        Text("ESTÚDIO DE CRIAÇÃO", color = Color.LightGray, fontSize = 9.sp, letterSpacing = 1.5.sp)
                    }
                }
                Spacer(Modifier.height(22.dp))
                when(selected) {
                    "Início" -> HomeScreen { selected = "Criar vídeo" }
                    "Agentes" -> AgentsScreen()
                    "Projetos" -> InfoScreen("Seus projetos", "Seus projetos de vídeo aparecerão aqui.")
                    "Criar vídeo" -> InfoScreen("Novo vídeo", "O espaço de criação está preparado. A conexão com os serviços de geração de vídeo será configurada na próxima etapa.")
                    else -> InfoScreen("Configurações", "Preferências do Studio 12 AI.")
                }
            }
        }
    }
}


@Composable
fun StudioLogo() {
    Box(
        modifier = Modifier
            .size(54.dp)
            .background(Brush.linearGradient(listOf(Color(0xFF123B70), Color(0xFF071426))), RoundedCornerShape(16.dp))
            .border(1.5.dp, Neon, RoundedCornerShape(16.dp)),
        contentAlignment = Alignment.Center
    ) {
        Column(horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.Center) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text("S", color = Color.White, fontSize = 25.sp, fontWeight = FontWeight.Black)
                Text("12", color = Neon, fontSize = 15.sp, fontWeight = FontWeight.ExtraBold)
            }
            Text("▶ AI", color = Neon, fontSize = 9.sp, fontWeight = FontWeight.Bold, letterSpacing = 1.sp)
        }
    }
}

@Composable
fun HomeScreen(onCreate: () -> Unit) {
    Text("Seu estúdio de criação", color = Color.White, fontSize = 27.sp, fontWeight = FontWeight.Bold)
    Text("Transforme ideias em histórias cinematográficas.", color = Color.LightGray, fontSize = 14.sp)
    Spacer(Modifier.height(24.dp))
    Card(colors = CardDefaults.cardColors(containerColor = Panel), shape = RoundedCornerShape(22.dp)) {
        Column(Modifier.fillMaxWidth().padding(20.dp)) {
            Text("CENTRAL DE PRODUÇÃO", color = Neon, fontSize = 11.sp, fontWeight = FontWeight.Bold)
            Spacer(Modifier.height(8.dp))
            Text("Sua próxima história começa aqui.", fontSize = 21.sp, fontWeight = FontWeight.Bold)
            Spacer(Modifier.height(16.dp))
            Button(onClick = onCreate, modifier = Modifier.fillMaxWidth()) { Text("＋  Criar novo vídeo") }
        }
    }
    Spacer(Modifier.height(22.dp))
    Text("EQUIPE DE 12 AGENTES", color = Neon, fontSize = 12.sp, fontWeight = FontWeight.Bold)
    Spacer(Modifier.height(8.dp))
    Text("Roteiro • Direção • Personagens • Cenários • Animação • Câmera • Voz • Música • Edição • Continuidade • Revisão • Produção", color = Color.LightGray, fontSize = 13.sp, lineHeight = 21.sp)
    Spacer(Modifier.height(20.dp))
    Text("FLUXO DE TRABALHO", color = Neon, fontSize = 12.sp, fontWeight = FontWeight.Bold)
    Text("Ideia  →  Roteiro  →  Cenas  →  Animação  →  Edição", color = Color.White, fontSize = 15.sp)
}

@Composable
fun AgentsScreen() {
    val agents = listOf("Roteirista","Diretor criativo","Designer de personagens","Designer de cenários","Diretor de animação","Diretor de câmera","Especialista em voz","Diretor musical","Editor","Supervisor de continuidade","Revisor de qualidade","Produtor executivo")
    Text("Equipe inteligente", color = Color.White, fontSize = 25.sp, fontWeight = FontWeight.Bold)
    Text("12 funções organizadas para produzir cada episódio.", color = Color.LightGray)
    Spacer(Modifier.height(14.dp))
    LazyColumn(verticalArrangement = Arrangement.spacedBy(9.dp)) {
        items(agents.size) { i ->
            Card(colors = CardDefaults.cardColors(containerColor = Panel), shape = RoundedCornerShape(14.dp)) {
                Row(Modifier.fillMaxWidth().padding(14.dp), verticalAlignment = Alignment.CenterVertically) {
                    Text((i+1).toString().padStart(2,'0'), color = Neon, fontWeight = FontWeight.Bold)
                    Spacer(Modifier.width(14.dp))
                    Text(agents[i], color = Color.White, fontWeight = FontWeight.Medium)
                    Spacer(Modifier.weight(1f))
                    Text("Preparado", color = Color(0xFF80D8FF), fontSize = 11.sp)
                }
            }
        }
    }
}

@Composable
fun InfoScreen(title: String, description: String) {
    Text(title, color = Color.White, fontSize = 26.sp, fontWeight = FontWeight.Bold)
    Spacer(Modifier.height(12.dp))
    Text(description, color = Color.LightGray, fontSize = 15.sp, lineHeight = 22.sp)
}

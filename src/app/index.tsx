import { useState } from 'react';
import { Image } from 'expo-image';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  const [tarefa, setTarefa] = useState('');

  const [tarefas, setTarefas] = useState([
    { id: 1, texto: 'Correr durante 1h', concluida: false },
    { id: 2, texto: 'Musculação por 2hs', concluida: false },
    { id: 3, texto: 'Basquete por 1h30', concluida: false },
  ]);

  // Novos contadores de esporte
  const [passos, setPassos] = useState(3200);
  const [calorias, setCalorias] = useState(180);
  const [peso, setPeso] = useState(50);

  function adicionarTarefa() {
    if (!tarefa.trim()) return;

    const novaTarefa = {
      id: Date.now(),
      texto: tarefa,
      concluida: false,
    };

    setTarefas([...tarefas, novaTarefa]);
    setTarefa('');
  }

  function concluirTarefa(id: number) {
    setTarefas(
      tarefas.map((item) =>
        item.id === id
          ? { ...item, concluida: !item.concluida }
          : item
      )
    );
  }

  function excluirTarefa(id: number) {
    setTarefas(tarefas.filter((item) => item.id !== id));
  }

  const totalConcluidas = tarefas.filter((item) => item.concluida).length;

return (
  <View style={styles.container}>

    <ScrollView>
      <Text style={styles.title}>Esportarefas</Text>
      <Image
      source={require('@/assets/images/tenis.png')}
      style={{
        width: 300,
        height: 300,
        alignSelf: 'center',
        marginBottom: -60,
        marginTop: -80
      }}
      contentFit="contain"
    />
      <Text style={styles.minititle}>Vamos nos exercitar!</Text>

      {/* ===== SEÇÃO DE ESTATÍSTICAS DE ESPORTE ===== */}
      <View style={styles.statsContainer}>
        <Text style={styles.statsTitle}>Estatísticas do Dia</Text>

        <View style={styles.statsRow}>
          
          <View style={styles.statCard}>
            <Ionicons name="walk" size={28} color="#07b0ff" />
            <Text style={styles.statNumber}>{passos}</Text>
            <Text style={styles.statLabel}>Passos</Text>
            <TouchableOpacity
              style={styles.statButton}
              onPress={() => setPassos(passos + 100)}
            >
              <Text style={styles.statButtonText}>+100</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.statButton}
              onPress={() => setPassos(passos - 100)}
            >
              <Text style={styles.statButtonText}>-100</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.statCard}>
            <Ionicons name="flame" size={28} color="#ff6b35" />
            <Text style={styles.statNumber}>{calorias}</Text>
            <Text style={styles.statLabel}>Calorias(kcal)</Text>
            <TouchableOpacity
              style={styles.statButton}
              onPress={() => setCalorias(calorias + 10)}
            >
              <Text style={styles.statButtonText}>+10</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.statButton}
              onPress={() => setCalorias(calorias - 10)}
            >
              <Text style={styles.statButtonText}>-10</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.statCard}>
            <Ionicons name="barbell" size={28} color="#67af3d" />
            <Text style={styles.statNumber}>{peso}</Text>
            <Text style={styles.statLabel}>Peso(kg)</Text>
            <TouchableOpacity
              style={styles.statButton}
              onPress={() => setPeso(peso + 10)}
            >
              <Text style={styles.statButtonText}>+10</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.statButton}
              onPress={() => setPeso(peso - 10)}
            >
              <Text style={styles.statButtonText}>-10</Text>
            </TouchableOpacity>
          </View>

        </View>
      </View>

      {/* ===== FORMULÁRIO DE TAREFA ===== */}
      <TextInput
        style={styles.input}
        placeholder="Digite uma tarefa:"
        placeholderTextColor="#aaa"
        value={tarefa}
        onChangeText={setTarefa}
      />

      <TouchableOpacity
        style={styles.botaoAdicionar}
        onPress={adicionarTarefa}
      >
        <Ionicons name="add-circle" size={20} color="#fff" />
        <Text style={styles.botaoAdicionarTexto}>ADICIONAR</Text>
      </TouchableOpacity>

      <Text style={styles.contador}>
        {totalConcluidas} de {tarefas.length} tarefas concluídas
      </Text>

{/* Barra de progresso das tarefas */}
<View style={styles.progressBarContainer}>
  <View
    style={[
      styles.progressBar,
      {
        width: tarefas.length > 0 
          ? `${(totalConcluidas / tarefas.length) * 100}%` 
          : '0%',
      },
    ]}
  />
</View>
<Text style={styles.progressText}>
  {tarefas.length > 0 
    ? `${Math.round((totalConcluidas / tarefas.length) * 100)}% concluído`
    : '0% concluído'}
</Text>

      {/* ===== LISTA DE TAREFAS ===== */}
      {tarefas.map((item) => (
        <View style={styles.itemContainer} key={item.id}>
          <TouchableOpacity
            style={styles.itemTexto}
            onPress={() => concluirTarefa(item.id)}
          >
            <Ionicons
              name={item.concluida ? 'checkmark-circle' : 'ellipse-outline'}
              size={22}
              color={item.concluida ? '#2e7d32' : '#2196f3'}
            />
            <Text
              style={[
                styles.item,
                item.concluida && styles.itemConcluido,
              ]}
            >
              {item.texto}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => excluirTarefa(item.id)}>
            <Ionicons name="trash-outline" size={20} color="#e53935" />
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  </View>
);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#1F0062',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
    textAlign: 'center',
    color: 'white',
  },

  minititle: {
    fontSize: 16,
    marginBottom: 16,
    textAlign: 'center',
    color: '#ccc',
  },

  // Estilos da seção de estatísticas
  statsContainer: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },

  statsTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  statCard: {
    alignItems: 'center',
    flex: 1,
  },

  statNumber: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 4,
  },

  statLabel: {
    color: '#ddd',
    fontSize: 13,
  },

  statSmall: {
    color: '#aaa',
    fontSize: 11,
  },

  statButton: {
    marginTop: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },

  statButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },

  input: {
    borderWidth: 1,
    borderColor: '#555',
    borderRadius: 8,
    padding: 12,
    color: 'white',
    backgroundColor: 'rgba(255,255,255,0.08)',
  },

  botaoAdicionar: {
    flexDirection: 'row',
    backgroundColor: '#07b0ff',
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },

  botaoAdicionarTexto: {
    color: '#fff',
    fontWeight: 'bold',
  },

  contador: {
    marginTop: 20,
    marginBottom: 10,
    fontSize: 20,
    color: 'white',
    textAlign: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    padding: 16,
  },

progressBarContainer: {
  height: 12,
  backgroundColor: 'rgba(255,255,255,0.15)',
  borderRadius: 6,
  marginTop: 8,
  overflow: 'hidden',
},

progressBar: {
  height: '100%',
  backgroundColor: '#07b0ff',
  borderRadius: 6,
},

progressText: {
  color: '#ccc',
  fontSize: 13,
  textAlign: 'center',
  marginTop: 4,
  marginBottom: 10,
},

  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },

  itemTexto: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 8,
  },

  item: {
    fontSize: 16,
    flexShrink: 1,
    color: 'white',
  },

  itemConcluido: {
    textDecorationLine: 'line-through',
    color: '#9e9e9e',
  },
});
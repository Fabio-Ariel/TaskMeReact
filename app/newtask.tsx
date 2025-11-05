import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";

export default function NovaTarefa() {
  // Estado para armazenar o nome da tarefa
  const [tarefas, setTarefas] = useState<string>("");
  
  // Estado para armazenar a lista de tarefas
  const [listaTarefas, setListaTarefas] = useState<string[]>([]);
  
  // Estado para armazenar a descrição da tarefa
  const [descricaotarefas, setescricaotarefas] = useState<string>("");
  
  // Estado para controlar a altura dinâmica do campo de descrição
  const [heightDescricao, setHeightDescricao] = useState(150);
  
  // Estado para controlar a prioridade da tarefa
  const [prioridade, setPrioridade] = useState<string>("");
  
  // Hook de navegação do Expo Router
  const router = useRouter();

  // Função para salvar tarefa no AsyncStorage
  const salvarTarefa = async () => {
    // Validação: verificar se os campos estão preenchidos
    if (!tarefas.trim()) {
      Alert.alert("Erro", "Por favor, digite o nome da tarefa");
      return;
    }
    
    if (!prioridade) {
      Alert.alert("Erro", "Por favor, selecione uma prioridade");
      return;
    }

    try {
      // Criar objeto da nova tarefa
      const novaTarefa = {
        id: Date.now().toString(),
        nome: tarefas,
        descricao: descricaotarefas,
        prioridade: prioridade,
        dataCriacao: new Date().toISOString(),
        concluida: false,
      };

      // Buscar tarefas existentes do AsyncStorage
      const tarefasSalvas = await AsyncStorage.getItem('tarefas');
      const listaTarefas = tarefasSalvas ? JSON.parse(tarefasSalvas) : [];

      // Adicionar a nova tarefa na lista
      listaTarefas.push(novaTarefa);

      // Salvar a lista atualizada no AsyncStorage
      await AsyncStorage.setItem('tarefas', JSON.stringify(listaTarefas));

      // Mostrar mensagem de sucesso
      Alert.alert("Sucesso", "Tarefa adicionada com sucesso!");

      // Voltar para a tela anterior
      router.back();
    } catch (error) {
      console.log('Erro ao salvar tarefa:', error);
      Alert.alert("Erro", "Não foi possível salvar a tarefa");
    }
  };

  return (
    <View
      style={{
        flex: 1,
        padding: 20,
        marginTop: 200
      }}
    >
      {/* Título do aplicativo no topo da tela */}
      <Text
        style={{
          position: "absolute",
          top: -90,
          marginLeft: 105,
          fontSize: 55,
          color: "#000000ff",
          fontWeight: "bold",
        }}
      >
        TaskMe
      </Text>

      {/* Label "Nome" acima do campo de entrada */}
      <Text
         style={{
           position: "absolute",
           top: 40,
           left: 54,
           fontSize: 20,
           fontWeight: "bold",
           color: "#000000ff",
         }}
      >    
        Nome
      </Text>

      {/* Campo de entrada para o nome da tarefa */}
      <TextInput
          value={tarefas}
          onChangeText={setTarefas}
          placeholder="Digite o nome da sua tarefa aqui"
          placeholderTextColor={"#888"}
          style={{
              borderWidth: 1,
              borderColor: "#000000ff",
              borderRadius: 5,
              padding: 10,
              marginTop: 60,
              marginBottom: 20,
              marginHorizontal: 35,
              fontSize: 16,
          }}
      />

      {/* Botão de voltar com ícone de seta */}
      <Pressable 
        onPress={() => router.back()}
        style={{ position: "absolute", top: -70, left: 60 }}
      >
        <Ionicons name="arrow-back" size={28} color="#000" />
      </Pressable>

      {/* Label "Descrição" acima do campo de entrada */}
      <Text
         style={{
           position: "absolute",
           top: 140,
           left: 54,
           fontSize: 20,
           fontWeight: "bold",
           color: "#000000ff",
         }}
      >    
        Descrição
      </Text>

      {/* Campo de entrada multilinha para a descrição da tarefa */}
      <TextInput
          value={descricaotarefas}
          onChangeText={setescricaotarefas}
          placeholder="Digite a descrição da sua tarefa aqui"
          placeholderTextColor={"#888"}
          multiline={true}
          textAlignVertical="top"
          onContentSizeChange={(event) => {
              setHeightDescricao(Math.max(150, event.nativeEvent.contentSize.height));
          }}
          style={{
              borderWidth: 1,
              borderColor: "#000000ff",
              borderRadius: 5,
              paddingTop: 15, 
              paddingBottom: 15, 
              paddingHorizontal: 15, 
              marginTop: 40,
              marginBottom: 20,
              marginHorizontal: 35,
              fontSize: 16,
              height: heightDescricao,
              maxHeight: 300,
          }}
      />

      {/* Label "Prioridade" */}
      <Text
        style={{
           position: "absolute",
           top: 350,
           left: 54,
           fontSize: 20,
           fontWeight: "bold",
           color: "#000000ff",
         }}
      >    
        Prioridade:
      </Text>
      
      {/* Caixinha 1 Dia */}
      <Pressable
        onPress={() => setPrioridade("1dia")}
        style={{
          position: "absolute",
          top: 390,
          left: 60,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <View
          style={{
            width: 24,
            height: 24,
            borderWidth: 2,
            borderColor: "#000000ff",
            borderRadius: 4,
            backgroundColor: prioridade === "1dia" ? "#000000ff" : "#ffffffff",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {prioridade === "1dia" && (
            <Ionicons name="checkmark" size={18} color="#ffffffff" />
          )}
        </View>
        <Text style={{ fontSize: 16, marginLeft: 10, color: "#eb3535ce" }}>1 Dia</Text>
      </Pressable>

      {/* Caixinha 1 Semana */}
      <Pressable
        onPress={() => setPrioridade("1semana")}
        style={{
          position: "absolute",
          top: 430,
          left: 60,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <View
          style={{
            width: 24,
            height: 24,
            borderWidth: 2,
            borderColor: "#000000ff",
            borderRadius: 4,
            backgroundColor: prioridade === "1semana" ? "#000000ff" : "#ffffffff",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {prioridade === "1semana" && (
            <Ionicons name="checkmark" size={18} color="#fff" />
          )}
        </View>
        <Text style={{ fontSize: 16, marginLeft: 10, color: "#f3cb1aff" }}>1 Semana</Text>
      </Pressable>

      {/* Caixinha 1 Mês */}
      <Pressable
        onPress={() => setPrioridade("1mes")}
        style={{
          position: "absolute",
          top: 470,
          left: 60,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <View
          style={{
            width: 24,
            height: 24,
            borderWidth: 2,
            borderColor: "#000000ff",
            borderRadius: 4,
            backgroundColor: prioridade === "1mes" ? "#000000ff" : "rgba(255, 255, 255, 1)",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {prioridade === "1mes" && (
            <Ionicons name="checkmark" size={18} color="#ffffffff" />
          )}
        </View>
        <Text style={{ fontSize: 16, marginLeft: 10, color: "#168b0780" }}>1 Mês</Text>
      </Pressable>

      {/* Botão Salvar Tarefa */}
      <Pressable
        onPress={salvarTarefa}
        style={{
          position: "absolute",
          bottom: 50,
          left: 35,
          right: 35,
          backgroundColor: "#000000ff",
          padding: 15,
          borderRadius: 8,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff", fontSize: 18, fontWeight: "bold" }}>
          Salvar Tarefa
        </Text>
      </Pressable>
    </View>
  );
}
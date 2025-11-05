import { Text, View, Pressable, TextInput, Alert } from "react-native";
import React, { useState, useEffect } from "react";
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function EditTask() {
  const [tarefas, setTarefas] = useState<string>("");
  const [descricaotarefas, setescricaotarefas] = useState<string>("");
  const [heightDescricao, setHeightDescricao] = useState(150);
  const [prioridade, setPrioridade] = useState<string>("");
  const [concluida, setConcluida] = useState<boolean>(false);
  
  const router = useRouter();
  const { id } = useLocalSearchParams(); // Pega o ID da tarefa da URL

  // Carregar dados da tarefa ao abrir a tela
  useEffect(() => {
    carregarTarefa();
  }, []);

  const carregarTarefa = async () => {
    try {
      const tarefasSalvas = await AsyncStorage.getItem('tarefas');
      if (tarefasSalvas) {
        const lista = JSON.parse(tarefasSalvas);
        const tarefa = lista.find((t: any) => t.id === id);
        
        if (tarefa) {
          setTarefas(tarefa.nome);
          setescricaotarefas(tarefa.descricao || "");
          setPrioridade(tarefa.prioridade);
          setConcluida(tarefa.concluida || false);
        }
      }
    } catch (error) {
      console.log('Erro ao carregar tarefa:', error);
    }
  };

  const salvarEdicao = async () => {
    if (!tarefas.trim()) {
      Alert.alert("Erro", "Por favor, digite o nome da tarefa");
      return;
    }
    
    if (!prioridade) {
      Alert.alert("Erro", "Por favor, selecione uma prioridade");
      return;
    }

    try {
      const tarefasSalvas = await AsyncStorage.getItem('tarefas');
      const lista = tarefasSalvas ? JSON.parse(tarefasSalvas) : [];

      // Encontrar índice da tarefa
      const index = lista.findIndex((t: any) => t.id === id);
      
      if (index !== -1) {
        // Atualizar tarefa
        lista[index] = {
          ...lista[index],
          nome: tarefas,
          descricao: descricaotarefas,
          prioridade: prioridade,
          concluida: concluida,
        };

        await AsyncStorage.setItem('tarefas', JSON.stringify(lista));
        Alert.alert("Sucesso", "Tarefa atualizada com sucesso!");
        router.back();
      }
    } catch (error) {
      console.log('Erro ao salvar edição:', error);
      Alert.alert("Erro", "Não foi possível atualizar a tarefa");
    }
  };

  const excluirTarefa = async () => {
    Alert.alert(
      "Excluir Tarefa",
      "Tem certeza que deseja excluir esta tarefa?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            try {
              const tarefasSalvas = await AsyncStorage.getItem('tarefas');
              const lista = tarefasSalvas ? JSON.parse(tarefasSalvas) : [];
              
              const novaLista = lista.filter((t: any) => t.id !== id);
              
              await AsyncStorage.setItem('tarefas', JSON.stringify(novaLista));
              Alert.alert("Sucesso", "Tarefa excluída com sucesso!");
              router.back();
            } catch (error) {
              console.log('Erro ao excluir tarefa:', error);
              Alert.alert("Erro", "Não foi possível excluir a tarefa");
            }
          }
        }
      ]
    );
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
            backgroundColor: prioridade === "1mes" ? "#000000ff" : "#ffffffff",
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

      {/* Checkbox Concluída */}
      <Pressable
        onPress={() => setConcluida(!concluida)}
        style={{
          position: "absolute",
          top: 520,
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
            borderColor: "#22c55e",
            borderRadius: 4,
            backgroundColor: concluida ? "#22c55e" : "#ffffffff",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {concluida && (
            <Ionicons name="checkmark" size={18} color="#fff" />
          )}
        </View>
        <Text style={{ fontSize: 16, marginLeft: 10, color: "#22c55e", fontWeight: "600" }}>
          Marcar como concluída
        </Text>
      </Pressable>

      {/* Botões na parte inferior */}
      <View style={{ position: "absolute", bottom: 30, left: 35, right: 35 }}>
        {/* Botão Salvar */}
        <Pressable
          onPress={salvarEdicao}
          style={{
            backgroundColor: "#000000ff",
            padding: 15,
            borderRadius: 8,
            alignItems: "center",
            marginBottom: 10,
          }}
        >
          <Text style={{ color: "#fff", fontSize: 18, fontWeight: "bold" }}>
            Salvar Alterações
          </Text>
        </Pressable>

        {/* Botão Excluir */}
        <Pressable
          onPress={excluirTarefa}
          style={{
            backgroundColor: "#ef4444",
            padding: 15,
            borderRadius: 8,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#fff", fontSize: 18, fontWeight: "bold" }}>
            Excluir Tarefa
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
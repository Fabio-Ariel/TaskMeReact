import { Text, View, Pressable, FlatList } from "react-native";
import React, { useState } from "react";
import { useRouter } from 'expo-router';
import { useFocusEffect } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Tarefas() {
  const [tarefas, setTarefas] = useState<string>("");
  const [listaTarefas, setListaTarefas] = useState<any[]>([]);
  const router = useRouter();

  // Função para carregar tarefas do AsyncStorage
  const carregarTarefas = async () => {
    try {
      const tarefasSalvas = await AsyncStorage.getItem('tarefas');
      if (tarefasSalvas) {
        const lista = JSON.parse(tarefasSalvas);
        
        // Ordenar por prioridade
        const listaOrdenada = lista.sort((a: any, b: any) => {
          const prioridades: any = { "1dia": 1, "1semana": 2, "1mes": 3 };
          return prioridades[a.prioridade] - prioridades[b.prioridade];
        });
        
        setListaTarefas(listaOrdenada);
      }
    } catch (error) {
      console.log('Erro ao carregar tarefas:', error);
    }
  };

  // Recarrega tarefas sempre que a tela ganhar foco
  useFocusEffect(
    React.useCallback(() => {
      carregarTarefas();
    }, [])
  );

  return (
    <View
      style={{
        flex: 1,
        padding: 20,
        marginTop: 200
      }}
    >
      {/* Texto no topo */}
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

      {/* Lista de tarefas */}
      <FlatList
        data={listaTarefas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => router.push(`/edittask?id=${item.id}`)}
            style={{
              backgroundColor: item.concluida ? "#e8e8e8" : "#f5f5f5",
              padding: 15,
              borderRadius: 8,
              marginBottom: 15,
              borderLeftWidth: 4,
              borderLeftColor: 
                item.prioridade === "1dia" ? "#eb3535ce" :
                item.prioridade === "1semana" ? "#f3cb1aff" : "#168b0780",
              opacity: item.concluida ? 0.6 : 1,
            }}
          >
            <Text style={{ 
              fontSize: 18, 
              fontWeight: "bold", 
              color: "#000",
              textDecorationLine: item.concluida ? "line-through" : "none"
            }}>
              {item.nome}
            </Text>
            {item.descricao ? (
              <Text style={{ fontSize: 14, color: "#666", marginTop: 5 }}>
                {item.descricao}
              </Text>
            ) : null}
            <Text style={{ 
              fontSize: 12, 
              marginTop: 8,
              color: 
                item.prioridade === "1dia" ? "#eb3535ce" :
                item.prioridade === "1semana" ? "#f3cb1aff" : "#168b0780",
              fontWeight: "600"
            }}>
              Prioridade: {
                item.prioridade === "1dia" ? "1 Dia" :
                item.prioridade === "1semana" ? "1 Semana" : "1 Mês"
              }
            </Text>
            {item.concluida && (
              <Text style={{
                fontSize: 12,
                marginTop: 5,
                color: "#22c55e",
                fontWeight: "bold"
              }}>
                ✓ Concluída
              </Text>
            )}
          </Pressable>
        )}
        ListEmptyComponent={
          <Text style={{ 
            textAlign: "center", 
            color: "#999", 
            marginTop: 50,
            fontSize: 16 
          }}>
            Nenhuma tarefa adicionada ainda
          </Text>
        }
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      {/* Botão Adicionar Tarefa */}
      <Pressable
        onPress={() => {
          router.push('/newtask');
        }}
        style={{
          position: "absolute",
          bottom: 30,
          left: 78,
          right: 78,
          backgroundColor: "#000000ff",
          padding: 15,
          paddingHorizontal: 30,
          borderRadius: 5,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#ffffff", fontSize: 16 }}>
          + Nova Tarefa
        </Text>
      </Pressable>
    </View>
  );
}
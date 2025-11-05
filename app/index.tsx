import { Text, View, Pressable, TextInput } from "react-native";
import React, { useState } from "react";
import { Ionicons, FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function Login() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const onPressEntrar = () => {
    router.push('/tarefas');
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#ffffffff",
      }}
    >
      {/* Texto no topo */}
      <Text
        style={{
          position: "absolute",
          top: 130,
          fontSize: 55,
          color: "#000000ff",
          fontWeight: "bold",
        }}
      >
        TaskMe
      </Text>
      {/* Botão(Pressable) Lembrar me*/}
      <Pressable
        onPress={() => setRememberMe(!rememberMe)}
        style={{
          position: "absolute",
          top: 460,
          left: 60,
          width: 20,
          height: 20,
          borderWidth: 2,
          borderColor: "#000000ff",
          borderRadius: 4,
          backgroundColor: "#ffffffff",
          justifyContent: "center",
          alignItems: "center",
      }}
      >
      {rememberMe && <Text style={{ fontSize: 16, position: "absolute", top: -2}}>✓</Text>}
      </Pressable>


      
      {/* Texto Lembre me */}
      <Text
        style={{
          position: "absolute",
          top: 460,
          left: 85,
          fontSize: 15,
          fontWeight: "600",
          color: "#000000ff",
        }}
      >
        Lembre me
      </Text>


      <Text
        style={{
          position: "absolute",
          top: 270,
          left: 58,
          fontSize: 20,
          fontWeight: "600",
          color: "#000000ff",
        }}
      >
        Nome
      </Text>

      {/* Caixa de texto para usuário com ícone */}
      <View
        style={{
          position: "absolute",
          top: 300,
          left: 60,
          width: 300,
          height: 50,
          flexDirection: "row",
          alignItems: "center",
          borderWidth: 2,
          borderColor: "#000000ff",
          borderRadius: 10,
          backgroundColor: "#fff",
          paddingHorizontal: 10,
          
        }}
      >
        
        <TextInput
          style={{
            flex: 1,
            
            fontSize: 18,
          }}
          placeholder="Digite seu nome"
          placeholderTextColor="#888"
          value={username}
          onChangeText={setUsername}
        />
        <FontAwesome name="user" size={24} color="black" />
      </View>

      <Text
        style={{
          position: "absolute",
          top: 370,
          left: 60,
          fontSize: 20,
          fontWeight: "600",
          color: "#000000ff",
        }}
      >
        Senha
      </Text>

      {/* Caixa de texto para senha com ícone de olho */}
      <View
        style={{
          position: "absolute",
          top: 400,
          left: 60,
          width: 300,
          height: 50,
          flexDirection: "row",
          alignItems: "center",
          borderWidth: 2,
          borderColor: "#000000ff",
          borderRadius: 10,
          backgroundColor: "#fff",
          paddingHorizontal: 10,
        }}
      >
        <TextInput
          style={{
            flex: 1,
            fontSize: 18,
          }}
          placeholder="Digite sua senha"
          placeholderTextColor="#888"
          secureTextEntry={!passwordVisible}
          value={password}
          onChangeText={setPassword}
        />
        <Pressable onPress={() => setPasswordVisible(!passwordVisible)}>
          <Ionicons
            name={passwordVisible ? "eye" : "eye-off"}
            size={24}
            color="black"
          />
        </Pressable>
      </View>

      {/* Botão Entrar */}
      <Pressable
        onPress={onPressEntrar}
        style={({ pressed }) => [
          {
            position: "absolute",
            bottom: 300,
            left: 56,
          },
          {
            backgroundColor: pressed ? "#555" : "#000",
            paddingVertical: 15,
            paddingHorizontal: 30,
            borderRadius: 10,
            borderWidth: 2,
            borderColor: "#000",
          },
        ]}
      >
        <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 19 }}>
          Entrar
        </Text>
      </Pressable>
    </View>
  );
}
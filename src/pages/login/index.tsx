import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  Image,
} from "react-native";
import Checkbox from "expo-checkbox";
import { useNavigation } from "@react-navigation/native";
import { LoginNavigationProp } from "../../navigation/types";
import { styles } from "./style";

export default function Login() {
  const navigation = useNavigation<LoginNavigationProp>();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [salvarSenha, setSalvarSenha] = useState(false);

  return (
    <ImageBackground
      source={require("../../../assets/images.jpeg")}
      style={styles.bg}
      resizeMode="cover"
    >
      <View style={styles.overlay} />

      <View style={styles.container}>
        <Text style={styles.title}>ACESSAR SUA CONTA</Text>

        <TextInput
          style={styles.input}
          placeholder="CPF, CNPJ (só números) ou email"
          placeholderTextColor="#999"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />

        <View style={styles.passwordRow}>
          <TextInput
            style={styles.input}
            placeholder="Senha"
            placeholderTextColor="#999"
            secureTextEntry={!mostrarSenha}
            value={senha}
            onChangeText={setSenha}
          />
          <TouchableOpacity onPress={() => setMostrarSenha(!mostrarSenha)}>
            <Text style={styles.mostrar}>MOSTRAR</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.optionsRow}>
          <View style={styles.checkboxRow}>
            <Checkbox
              value={salvarSenha}
              onValueChange={setSalvarSenha}
              color={salvarSenha ? "#007aff" : undefined}
            />
            <Text style={styles.checkboxLabel}>Salvar Senha</Text>
          </View>

          <TouchableOpacity>
            <Text style={styles.link}>Esqueci a senha</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Home")}
        >
          <Text style={styles.buttonText}>Autenticar</Text>
        </TouchableOpacity>

        <View style={styles.registerRow}>
          <Text style={styles.registerText}>Não tem cadastro?</Text>
          <TouchableOpacity>
            <Text style={styles.link}>Cadastre-se</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.social}>
          <Text style={styles.socialTitle}>Outras formas de Login</Text>
          <View style={styles.socialRow}>
            <TouchableOpacity style={styles.iconBtn}>
              <Image
                source={require("../../../assets/Google.png")}
                style={styles.iconOnly}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn}>
              <Image
                source={require("../../../assets/Facebook.png")}
                style={styles.iconOnly}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
}

import { StyleSheet, Text, TextInput, TouchableOpacity, View, Alert, ImageBackground } from 'react-native'
import React, { useState } from 'react'

// useState = una herramienta de React que nos permite guardar y 
// actualizar información mientras la app está corriendo.
// Aquí la usamos para guardar lo que el usuario escribe.

// Lista de usuarios "registrados" (hardcodeados = escritos directo en el código)
const USUARIOS_REGISTRADOS = [
  { correo: "ana@correo.com", contrasena: "1234" },
  { correo: "juan@correo.com", contrasena: "abcd" },
  { correo: "admin@correo.com", contrasena: "admin123" },
];

// navigation: any = le decimos a esta pantalla que puede
// "navegar" (moverse) hacia otras pantallas
export default function loginScreen({ navigation }: any) {

  // Estas dos variables guardan lo que el usuario va escribiendo
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");

  // Esta función se ejecuta cuando el usuario presiona "Ingresar"
  const manejarLogin = () => {

    // .find() busca dentro del arreglo (lista) si existe algún usuario
    // que coincida exactamente con lo que escribió el usuario
    const usuarioEncontrado = USUARIOS_REGISTRADOS.find(
      (u) => u.correo === correo && u.contrasena === contrasena
    );

    if (usuarioEncontrado) {
      // Si lo encuentra, lo manda al Home (pantalla principal)
      navigation.replace("Mon cœur");
      // .replace() reemplaza el login en el historial de navegación
      // para que el usuario no pueda volver atrás con el botón "Atrás"
    } else {
      // Si no lo encuentra, muestra un aviso de error
      Alert.alert("Error", "Correo o contraseña incorrectos 😢");
    }
  };

  return (

    <ImageBackground
          source={{
            uri: 'https://www.gif-vif.com/trending/young-arcane-vi-wearing-hood-mheqdmjx4uwswyyh.gif',
          }}
          style={styles.background}
          resizeMode="cover" // O "stretch" si prefieres
        >
    <View style={styles.container}>

      <Text style={styles.titulo}>¡Bienvenido! 👋</Text>
      <Text style={styles.subtitulo}>Inicia sesión para continuar</Text>

      {/* Campo (espacio) donde el usuario escribe su correo */}
      <TextInput
        style={styles.input}
        placeholder="Correo electrónico"
        value={correo}
        onChangeText={setCorreo}      // Guarda cada letra que escribe
        keyboardType="email-address"  // Muestra el teclado optimizado para correos
        autoCapitalize="none"         // Evita que ponga mayúscula al inicio
      />

      {/* Campo donde el usuario escribe su contraseña */}
      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        value={contrasena}
        onChangeText={setContrasena}
        secureTextEntry={true}   // Oculta los caracteres con puntos (••••)
      />

      {/* Botón para intentar ingresar */}
      <TouchableOpacity style={styles.boton} onPress={manejarLogin}>
        <Text style={styles.textoBoton}>Ingresar</Text>
      </TouchableOpacity>

      {/* Pequeña ayuda visual para saber qué usuarios existen */}
      <Text style={styles.ayuda}>
        💡¡PROFE JONATTAN! Prueba con: admin@correo.com / admin123
      </Text>

    </View>
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,                    // flex:1 = ocupa toda la pantalla disponible
    justifyContent: "center",   // centra todo verticalmente
    alignItems: "center",       // centra todo horizontalmente
    //backgroundColor: "#fce4ec", // color rosado suave de fondo
    padding: 30,
  },
  titulo: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#c2185b",
  },
  subtitulo: {
    fontSize: 16,
    color: "#ffffff",
    marginBottom: 40,
    fontWeight: 'bold'
  },
  input: {
    width: "100%",          // ocupa todo el ancho disponible
    borderWidth: 1,
    borderColor: "#f48fb1",
    borderRadius: 12,       // bordes redondeados
    padding: 14,
    marginBottom: 16,
    backgroundColor: "white",
    fontSize: 16,
    elevation: 200,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  boton: {
    backgroundColor: "#e91e8c",
    width: "100%",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
    elevation: 200,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  textoBoton: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
  },
  ayuda: {
    marginTop: 30,
    color: "#ffffff",
    fontSize: 13,
    textAlign: "center",
    fontWeight: 'bold'
  },
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
})
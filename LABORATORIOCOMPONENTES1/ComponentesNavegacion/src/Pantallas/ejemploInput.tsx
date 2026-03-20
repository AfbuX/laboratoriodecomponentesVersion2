import { StyleSheet, Text, View, TextInput } from 'react-native'
import React, { useState } from 'react'
//import { TextInput } from 'react-native/types_generated/index';

export default function ejemploInput() {
  const [name,setName]= useState("");
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Ejemplo input</Text>

      <TextInput 

        placeholder="Ingresa tu nombre"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <Text style={styles.texto}>Hola {name}</Text>
    </View>
  )
}

const styles = StyleSheet.create({

  container:{
    padding:20,

  },
  titulo:{
    fontSize: 60,
    fontWeight: "bold"

  },
  input:{
    borderWidth:1,
    padding:10,
    marginBottom:20

  },
  texto:{
    color:"blue",
    fontSize:60,
    fontWeight: "bold"

  }
})
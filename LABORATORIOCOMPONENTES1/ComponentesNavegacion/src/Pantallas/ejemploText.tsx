import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function ejemploText() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Ejemplo Text</Text>

      <Text>Texto normal</Text>
      <Text style={{color:"#c20e0e"}}>Texto con color</Text>
      <Text style={{fontSize:30}}>Texto Grande</Text>

    </View>
  )
}

const styles = StyleSheet.create({
  container:
  {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  titulo:
  {
    fontSize: 30,
    fontWeight: "bold"
  }

})
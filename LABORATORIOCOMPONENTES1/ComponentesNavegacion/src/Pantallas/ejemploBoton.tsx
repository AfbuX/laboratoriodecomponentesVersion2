import { Button, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
//import { Button } from 'react-native/types_generated/index'

export default function ejemploBoton() {
  return (
    <View>
      <Text>Ejemplo Boton</Text>

      <Button
        title= "Boton Normal"
        onPress={()=> alert("Presionado.")}
      />

      <TouchableOpacity style={styles.Boton}>
          <Text style={styles.texto} onPress={()=> alert("Presionado!")}>
            Boton Personalizado 
          </Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({

  Boton:{
    backgroundColor: "#ffb7e3",
    padding: 15,
    //width: 50,
    alignContent: "center",
    alignItems: "center"
  },
  texto:{
    color:"black",
    margin: 20,

  }
})
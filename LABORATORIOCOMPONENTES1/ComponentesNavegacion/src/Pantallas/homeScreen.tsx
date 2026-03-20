import {Button, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'


export default function homeScreen({navigation}: any) {
  return (

    <ImageBackground
      source={{
        uri: 'https://i.pinimg.com/originals/5b/88/6b/5b886b0949e236ef25c7a95a11b01fcd.gif',
      }}
      style={styles.background}
      resizeMode="cover" // O "stretch" si prefieres
    >
    <View 
    //style={styles.view}
    >
      <Text style={styles.titulo}>¡Bienvenido al mejor Home que jamas veras en tu vida!</Text>

      <TouchableOpacity 
      style={styles.Boton} 
      onPress={() => navigation.navigate("Texto")}>
        <Text 
          style={styles.texto} 
          //onPress={() => navigation.navigate("Texto")}
          >
          El mejor TEXTO del mundo
        </Text>
      </TouchableOpacity>

      <TouchableOpacity 
      style={styles.Boton} 
      onPress={() => navigation.navigate("Input")}>
        <Text 
          style={styles.texto} 
          //onPress={() => navigation.navigate("Texto")}
          >
          El mejor INPUT del mundo
        </Text>
      </TouchableOpacity>

      <TouchableOpacity 
      style={styles.Boton} 
      onPress={() => navigation.navigate("Boton")}>
        <Text 
          style={styles.texto} 
          //onPress={() => navigation.navigate("Texto")}
          >
          El mejor BOTON del mundo
        </Text>
      </TouchableOpacity>

      <TouchableOpacity 
      style={styles.Boton} 
      onPress={() => navigation.navigate("Lista")}>
        <Text 
          style={styles.texto} 
          //onPress={() => navigation.navigate("Texto")}
          >
          La mejor LISTA del mundo
        </Text>
      </TouchableOpacity>

      <TouchableOpacity 
      style={styles.Boton} 
      onPress={() => navigation.navigate("Modal")}>
        <Text 
          style={styles.texto} 
          //onPress={() => navigation.navigate("Texto")}
          >
          La mejor MODAL del mundo
        </Text>
      </TouchableOpacity>

      {/* <Button
      title='Ejemplo de Input'
      onPress={() => navigation.navigate("Input")}
      />

      <Button
      title='Ejemplo de Botones'
      onPress={() => navigation.navigate("Boton")}
      />

      <Button
      title='Ejemplo de Lista'
      onPress={() => navigation.navigate("Lista")}
      />

      <Button
      title='Ejemplo de Modal'
      onPress={() => navigation.navigate("Modal")}
      /> */}
    </View>
    </ImageBackground>
  )
}

const styles = StyleSheet.create({

  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },

  Boton: {
    backgroundColor: '#b0e0e6',
    fontWeight:'bold',
    alignContent: 'center',
    alignItems: 'center',
    margin:20,
    justifyContent: 'center',
    textAlign:'center',
    borderRadius:50,
    elevation: 200,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

  },
  texto: {
    color: 'black',
    fontWeight:'bold',
    alignContent: 'center',
    alignItems: 'center',
    margin:20,
    justifyContent: 'center',
    textAlign:'center',
    
  },
  titulo:{
    backgroundColor:'#f695d2',
    fontWeight:'bold',
    alignContent: 'center',
    alignItems: 'center',
    padding:10,
    margin:20,
    justifyContent: 'center',
    textAlign:'center',
    borderWidth:1,
    borderRadius:50,
    borderColor:'white',
    elevation: 200,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  
  // view:{
  //   backgroundColor:'#f695d2'
  // }
})
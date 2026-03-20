import { Modal,Button, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
//import {  } from 'react-native/types_generated/index';

export default function ejemploModal() {

  const [visible,setVisible]= useState(false);

  return (
    <View style={styles.container}>
      <Text>ejemplomodal</Text>



      <Button 
      title='Abrir Modal'
      onPress={()=> setVisible(true)}
      />

      <Modal visible={visible} animationType="slide">
        <View style={styles.container2}>
          <Text> Este es un modal </Text>
            <Button 
      title='Cerrar Modal'
      onPress={()=> setVisible(false)}
      />
          
        </View>

      </Modal>
    </View>
  )
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    justifyContent: "center"
  },
  container2:{
    justifyContent: "center",
    alignContent:"center"
  }
})
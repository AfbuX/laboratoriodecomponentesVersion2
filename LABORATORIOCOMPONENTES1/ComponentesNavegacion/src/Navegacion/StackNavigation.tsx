import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import loginScreen from '../Pantallas/loginScreen';
import homeScreen from '../Pantallas/homeScreen';
import ejemploText from "../Pantallas/ejemploText";
import ejemploInput from "../Pantallas/ejemploInput";
import ejemploBoton from "../Pantallas/ejemploBoton";
import ejemploLista from "../Pantallas/ejemploLista";
import ejemploModal from "../Pantallas/ejemploModal";

const Stack = createNativeStackNavigator();
// createNativeStackNavigator = crea el sistema de navegación
// que apila (stack = pila) pantallas una encima de otra

export default function StackNavigator () {
    return (
        <NavigationContainer>
            <Stack.Navigator>

                <Stack.Screen
                     name="Login"
                     component={loginScreen}
                     options={{ headerShown: false }}
                      // headerShown: false = oculta la barra superior con el nombre
                      // de la pantalla, para que el login se vea más limpio
                />


                <Stack.Screen name="Mon cœur" component={homeScreen} />
                <Stack.Screen name="Texto" component={ejemploText} />
                
                <Stack.Screen name="Input" component={ejemploInput} />
                <Stack.Screen name="Boton" component={ejemploBoton} />
                <Stack.Screen name="Lista" component={ejemploLista} />
                <Stack.Screen name="Modal" component={ejemploModal} />
                </Stack.Navigator>
        </NavigationContainer>
    )
}
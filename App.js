import { AppState, View, Image, StatusBar } from "react-native"; 
import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { requestTrackingPermissionsAsync } from "expo-tracking-transparency";
import { FontProvider } from "./src/context/FontContext";
import { ChampionshipProvider } from "./src/context/ChampionshipContext";
import PreviewScreen from "./src/screens/PreviewScreen";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import HomeScreen from "./src/screens/HomeScreen";
import CreateMatchScreen from "./src/screens/CreateMatchScreen";
import CreateTeamScreen from "./src/screens/CreateTeamScreen";
import BracketScreen from "./src/screens/BracketScreen";
import ChampionshipScreen from "./src/screens/ChampionshipScreen";
import EditMatchScreen from "./src/screens/EditMatchScreen";

const Stack = createStackNavigator();

export default function App() {

  const getPermission = async () => {
    if (AppState.currentState === "active") {
      await requestTrackingPermissionsAsync();
    } else {
      setTimeout(() => getPermission(), 100);
    }
  };

  useEffect(() => {
    getPermission();
  }, []);

  return (
      <FontProvider>
        <ChampionshipProvider>
        <NavigationContainer>
          <StatusBar 
            barStyle="light-content" 
            backgroundColor="transparent" 
            translucent 
          />
          <Stack.Navigator initialRouteName="Preview">
            <Stack.Screen name="Preview" component={PreviewScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="CreateMatch" component={CreateMatchScreen} options={{ headerShown: false }} />
            <Stack.Screen name="CreateTeam" component={CreateTeamScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Bracket" component={BracketScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Championship" component={ChampionshipScreen} options={{ headerShown: false }} />
            <Stack.Screen name="EditMatch" component={EditMatchScreen} options={{ headerShown: false }} />
          </Stack.Navigator>
        </NavigationContainer>
        </ChampionshipProvider>
      </FontProvider>
  );
}

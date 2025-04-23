
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
  Image,
} from 'react-native';
import * as Updates from "expo-updates";
import { useFont } from '../context/FontContext';
import * as Progress from 'react-native-progress';

const PreviewScreen = ({ navigation }) => {
  const fonts = useFont();
  const [progress, setProgress] = useState(0);
  
  
  async function updatetext() {
    const res = await Updates.checkForUpdateAsync();
    if (res.isAvailable) {
      await Updates.fetchUpdateAsync();
      await Updates.reloadAsync();
    }
  }

  useEffect(() => {
    updatetext();
  }, []);

  useEffect(() => {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 1) {
            clearInterval(interval); 
            return 1;
          }
          return prev + 0.1; 
        });
      }, 550);
  
      return () => clearInterval(interval); 
    }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate('Welcome');
    }, 6000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <ImageBackground
      source={require('../../assets/preloader.png')}
      style={styles.backgroundImg}
    >
      <View style={styles.progressContainer}>
        <Progress.Bar
          progress={progress} 
          width={150} 
          height={15}
          color="#FCC004" 
          unfilledColor="#151515" 
          borderWidth={2} 
          borderColor='#fff'
          borderRadius={0} 
          animated={true} 
        />
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  progressContainer: {
    alignItems: 'center',
    marginBottom: 60, 
  },
  tab: {
    position: 'absolute',
    bottom: 0,
    right: 20,
  }
});

export default PreviewScreen;

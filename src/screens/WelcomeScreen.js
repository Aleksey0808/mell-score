import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
  const fonts = useFont();
  const [step, setStep] = useState(0);

  const stepsData = [
    {
      title: 'Create your own matches',
      text: 'Create your own match and watch its progress',
      image: require('../../assets/welcome/img1.png'),
    },
    {
      title: 'Create workouts your way',
      text: 'Create your own teams, their names, descriptions, and players',
      image: require('../../assets/welcome/img2.png'),
    },
    {
      title: 'Follow the match',
      text: 'Watch the match in action and change the results',
      image: require('../../assets/welcome/img3.png'),
    },
  ];

  const handleNext = () => {
    if (step < stepsData.length - 1) {
      setStep((prev) => prev + 1);
    } else {
      navigation.navigate('Home');
    }
  };

  const handleSkip = () => {
      navigation.navigate('Home');
  };

  return (
    <ImageBackground
      source={require('../../assets/welcome/welcome.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.imageContainer}>
          <Image source={stepsData[step].image} style={styles.stepImage} />
        </View>

        <View style={styles.contentWrapper}>
          <Text style={[styles.title, { fontFamily: fonts.bold }]}>
            {stepsData[step].title}
          </Text>
          <Text style={[styles.text, { fontFamily: fonts.regular }]}>
            {stepsData[step].text}
          </Text>
        </View>

        <View style={styles.footer}>
          <View style={{justifyContent: 'center', gap: 5,}}>
          <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
            <Text style={[styles.buttonText, { fontFamily: fonts.regular }]}>
              {step === stepsData.length - 1 ? 'Start' : 'Next'}
            </Text>
            <Image source={require('../../assets/welcome/arrow.png')} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
            <Text style={[styles.skipText, { fontFamily: fonts.regular }]}>
              Skip
            </Text>
          </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'center', 
    alignItems: 'center',
    padding: 10,
  },
  imageContainer: {
    flex: 1,
    alignItems: 'center',
  },
  stepImage: {
    resizeMode: 'contain',
  },
  contentWrapper: {
    flex: 1, 
    justifyContent: 'flex-end',
    // alignItems: 'flex-start',
    paddingRight: 60,
  },
  title: {
    fontSize: 40,
    color: '#FCC004',
    fontWeight: '700',
    textAlign: 'left',
    marginBottom: 20,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  text: {
    fontSize: 20,
    color: '#FCC004',
    fontWeight: '500',
    textAlign: 'left',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  footer: {
    alignItems: 'center',
    alignSelf: 'flex-end',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingBottom: 40,
    alignItems: 'center',
  },
  nextButton: {
    flexDirection:'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: '#FCC004',
    paddingVertical: 5,
    paddingHorizontal: 30,
    borderRadius: 8,
    // alignSelf: 'flex-end',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  skipButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 5,
    paddingHorizontal: 30,
    borderRadius: 8,
    // alignSelf: 'flex-end',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  skipText: {
    fontSize: 12,
    color: '#808080',
    fontWeight: '600',
    textDecorationLine: 'underline'
  },
  buttonText: {
    fontSize: 16,
    color: '#000',
    fontWeight: '600',
  },
});

export default WelcomeScreen;
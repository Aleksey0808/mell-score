import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Image,
  Dimensions,
  ScrollView,
  Modal,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFont } from '../context/FontContext';
import { launchImageLibrary } from 'react-native-image-picker';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';

const { width } = Dimensions.get('window');

const customLogos = [
  require('../../assets/elements/logo/1.png'),
  require('../../assets/elements/logo/2.png'),
  require('../../assets/elements/logo/3.png'),
  require('../../assets/elements/logo/4.png'),
  require('../../assets/elements/logo/5.png'),
  require('../../assets/elements/logo/6.png'),
  require('../../assets/elements/logo/7.png'),
];

const defaultLogo = require('../../assets/elements/plusLogo.png');

const positions = [
  'Goalkeeper', 'Right Back', 'Center Back', 'Left Back',
  'Defensive Midfielder', 'Central Midfielder', 'Attacking Midfielder',
  'Left Midfielder', 'Right Midfielder', 'Center Forward (Striker)',
  'Left Winger', 'Right Winger',
];

const CreateTeamScreen = ({ route }) => {
  const navigation = useNavigation();
  const fonts = useFont();
  const { onSave, initialTeam } = route.params || {};

  const [teamData, setTeamData] = useState({
    name: initialTeam?.name || '',
    logo: initialTeam?.logo || null,
    description: initialTeam?.description || '',
    players: initialTeam?.players?.length === 11
      ? initialTeam.players
      : Array(11).fill().map(() => ({ name: '', position: 'Goalkeeper' })),
  });

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedPlayerIndex, setSelectedPlayerIndex] = useState(null);

  const handlePickImage = () => {
    launchImageLibrary({ mediaType: 'photo', quality: 0.5 }, (response) => {
      if (response.assets && response.assets[0].uri) {
        setTeamData({ ...teamData, logo: response.assets[0].uri });
      } else if (response.errorCode) {
        console.error('ImagePicker Error:', response.errorMessage);
      }
    });
  };

  const handleSelectCustomLogo = (logo) => {
    setTeamData({ ...teamData, logo });
  };

  const handlePlayerChange = (index, field, value) => {
    const updatedPlayers = [...teamData.players];
    updatedPlayers[index] = { ...updatedPlayers[index], [field]: value };
    setTeamData({ ...teamData, players: updatedPlayers });
  };

  const openPositionModal = (index) => {
    setSelectedPlayerIndex(index);
    setModalVisible(true);
  };

  const selectPosition = (position) => {
    if (selectedPlayerIndex !== null) {
      handlePlayerChange(selectedPlayerIndex, 'position', position);
    }
    setModalVisible(false);
    setSelectedPlayerIndex(null);
  };

  const handleSave = () => {
    if (!teamData.name) {
      alert('Team name is required');
      return;
    }
    if (!teamData.players.every((player) => player.name && player.position)) {
      alert('All players must have a name and position listed..');
      return;
    }
    if (onSave) {
      onSave(teamData);
    }
    navigation.goBack();
  };

  const logoItems = [
    { type: 'gallery', logo: defaultLogo },
    ...customLogos.map((logo, index) => ({ type: 'custom', logo, id: index })),
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Header title={'Create a team'} navigation={navigation} />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <TextInput
          style={[styles.input, { fontFamily: fonts.regular }]}
          placeholder="Team name"
          value={teamData.name}
          onChangeText={(text) => setTeamData({ ...teamData, name: text })}
        />
        <View style={styles.logoSection}>
          <Text style={[styles.label, { fontFamily: fonts.regular }]}>
            Team logo
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.logoList}
            contentContainerStyle={{ paddingHorizontal: 5 }}
          >
            {logoItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.logoItem,
                  teamData.logo === item.logo ? styles.selectedLogo : null,
                ]}
                onPress={() => handleSelectCustomLogo(item.logo)}
              >
                <Image source={item.logo} style={styles.customLogo} />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
        <View style={styles.playerSection}>
          <Text style={[styles.label, { fontFamily: fonts.regular }]}>
            Players
          </Text>
          {teamData.players.map((player, index) => (
            <View key={index} style={styles.playerForm}>
              <TextInput
                style={[styles.input, { fontFamily: fonts.regular, flex: 1 }]}
                placeholder={`Имя ${index + 1}`}
                value={player.name}
                onChangeText={(text) => handlePlayerChange(index, 'name', text)}
              />
              <TouchableOpacity
                style={styles.positionButton}
                onPress={() => openPositionModal(index)}
              >
                <Text style={[styles.positionText, { fontFamily: fonts.regular }]}>
                  {player.position || 'Select position'}
                </Text>
                <Icon name="arrow-drop-down" size={24} color="#333" />
              </TouchableOpacity>
            </View>
          ))}
        </View>
        <TextInput
          style={[styles.input, { fontFamily: fonts.regular, height: 120, textAlignVertical: 'top' }]}
          placeholder="Description of the command"
          multiline
          value={teamData.description}
          onChangeText={(text) => setTeamData({ ...teamData, description: text })}
        />
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={[styles.buttonText, { fontFamily: fonts.bold }]}>
            Save team
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={[styles.modalTitle, { fontFamily: fonts.bold }]}>
              Select position
            </Text>
            <FlatList
              data={positions}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalItem}
                  onPress={() => selectPosition(item)}
                >
                  <Text style={[styles.modalItemText, { fontFamily: fonts.regular }]}>
                    {item}
                  </Text>
                </TouchableOpacity>
              )}
              style={styles.modalList}
            />
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={[styles.closeButtonText, { fontFamily: fonts.bold }]}>
                Cancel
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    padding: 20,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 5,
    padding: 10,
    fontSize: 16,
    borderColor: '#e0e0e0',
    borderWidth: 1,
    marginBottom: 15,
  },
  logoSection: {
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    color: '#333',
    marginBottom: 5,
  },
  logoList: {
    marginVertical: 10,
  },
  logoItem: {
    marginRight: 10,
  },
  customLogo: {
    width: 80,
    height: 80,
    borderRadius: 10,
  },
  selectedLogo: {
    borderWidth: 3,
    borderRadius: 10,
    borderColor: '#FCC004',
  },
  playerSection: {
    marginBottom: 15,
  },
  playerForm: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  positionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderRadius: 5,
    padding: 10,
    marginLeft: 10,
    borderColor: '#e0e0e0',
    borderWidth: 1,
  },
  positionText: {
    fontSize: 16,
    color: '#333',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 10,
    width: width * 0.8,
    maxHeight: '50%',
    padding: 20,
  },
  modalTitle: {
    fontSize: 18,
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  modalList: {
    flexGrow: 0,
  },
  modalItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  modalItemText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
  closeButton: {
    marginTop: 10,
    padding: 10,
    backgroundColor: '#FCC004',
    borderRadius: 5,
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 16,
    color: '#000',
  },
  saveButton: {
    backgroundColor: '#FCC004',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    fontSize: 16,
    color: '#000',
  },
});

export default CreateTeamScreen;
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useFont } from '../context/FontContext';
import { launchImageLibrary } from 'react-native-image-picker';
import { Picker } from '@react-native-picker/picker';

const { width } = Dimensions.get('window');

const customLogos = [
  require('../../assets/elements/logo/1.png'),
  require('../../assets/elements/logo/2.png'),
  require('../../assets/elements/logo/3.png'),
  require('../../assets/elements/logo/4.png'),
  require('../../assets/elements/logo/5.png'),
];

const defaultLogo = require('../../assets/elements/defaultLogo.png');

const positions = [
  'Goalkeeper', 'Right Back', 'Center Back', 'Left Back',
  'Defensive Midfielder', 'Central Midfielder', 'Attacking Midfielder',
  'Left Midfielder', 'Right Midfielder', 'Center Forward (Striker)',
  'Left Winger', 'Right Winger',
];

const TeamModal = ({ onClose, onSave, initialTeam }) => {
  const fonts = useFont();
  const [teamData, setTeamData] = useState({
    name: initialTeam?.name || '',
    logo: initialTeam?.logo || '',
    description: initialTeam?.description || '',
    players: initialTeam?.players || [],
  });

  const [playerData, setPlayerData] = useState({ name: '', position: 'Goalkeeper' });

  const handlePickImage = () => {
    launchImageLibrary({ mediaType: 'photo', quality: 0.5 }, (response) => {
      if (response.assets && response.assets[0].uri) {
        setTeamData({ ...teamData, logo: response.assets[0].uri });
      }
    });
  };

  const handleSelectCustomLogo = (logo) => {
    setTeamData({ ...teamData, logo });
  };

  const handleAddPlayer = () => {
    if (playerData.name && teamData.players.length < 11) {
      const updated = [...teamData.players, playerData];
      setTeamData({ ...teamData, players: updated });
      setPlayerData({ name: '', position: 'Goalkeeper' });
    } else if (!playerData.name) {
      alert('Player name is required');
    } else {
      alert('You can only add 11 players');
    }
  };

  const handleSave = () => {
    if (teamData.name && teamData.players.length === 11) {
      onSave(teamData);
      onClose();
    } else {
      alert('Team name and exactly 11 players required');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Text style={{ fontSize: 18 }}>✕</Text>
        </TouchableOpacity>

        <Text style={[styles.title, { fontFamily: fonts.bold }]}>Create Team</Text>

        <TextInput
          style={[styles.input, { fontFamily: fonts.regular }]}
          placeholder="Team Name"
          value={teamData.name}
          onChangeText={(text) => setTeamData({ ...teamData, name: text })}
        />

        <Text style={[styles.label, { fontFamily: fonts.regular }]}>Logo</Text>
        <ScrollView horizontal style={styles.logoList}>
          <TouchableOpacity onPress={handlePickImage} style={styles.logoBox}>
            <Text style={{ fontSize: 12 }}>Add from Gallery</Text>
          </TouchableOpacity>
          {customLogos.map((logo, i) => (
            <TouchableOpacity key={i} onPress={() => handleSelectCustomLogo(logo)}>
              <Image source={logo} style={styles.logoBox} />
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Image
          source={teamData.logo ? { uri: teamData.logo } : defaultLogo}
          style={styles.logoPreview}
        />

        <TextInput
          style={[styles.input, { fontFamily: fonts.regular, height: 80 }]}
          placeholder="Team Description"
          multiline
          value={teamData.description}
          onChangeText={(text) => setTeamData({ ...teamData, description: text })}
        />

        <Text style={[styles.label, { fontFamily: fonts.regular }]}>Add Player</Text>
        <View style={styles.row}>
          <TextInput
            placeholder="Player Name"
            style={[styles.input, { flex: 1 }]}
            value={playerData.name}
            onChangeText={(text) => setPlayerData({ ...playerData, name: text })}
          />
          <Picker
            selectedValue={playerData.position}
            style={styles.picker}
            onValueChange={(value) =>
              setPlayerData({ ...playerData, position: value })
            }
          >
            {positions.map((pos) => (
              <Picker.Item key={pos} label={pos} value={pos} />
            ))}
          </Picker>
        </View>

        <TouchableOpacity style={styles.addButton} onPress={handleAddPlayer}>
          <Text style={{ color: '#fff' }}>Add Player</Text>
        </TouchableOpacity>

        {teamData.players.map((player, idx) => (
          <Text key={idx} style={[styles.playerItem, { fontFamily: fonts.regular }]}>
            {idx + 1}. {player.name} - {player.position}
          </Text>
        ))}

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={{ color: '#fff' }}>Save Team</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff' 
  },
  content: { 
    padding: 20 
  },
  closeButton: { 
    alignSelf: 'flex-end' 
  },
  title: { 
    fontSize: 22, 
    textAlign: 'center', 
    marginBottom: 20 
  },
  input: {
    backgroundColor: '#eee',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  label: { marginTop: 10, marginBottom: 5 },
  logoList: { flexDirection: 'row', marginBottom: 10 },
  logoBox: {
    width: 70,
    height: 70,
    marginRight: 10,
    backgroundColor: '#ddd',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoPreview: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignSelf: 'center',
    marginBottom: 10,
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  picker: { width: 140, marginLeft: 10 },
  addButton: {
    backgroundColor: '#28a745',
    padding: 10,
    borderRadius: 8,
    marginVertical: 10,
    alignItems: 'center',
  },
  saveButton: {
    backgroundColor: '#007bff',
    padding: 14,
    borderRadius: 10,
    marginTop: 20,
    alignItems: 'center',
  },
  playerItem: {
    fontSize: 14,
    marginVertical: 2,
    color: '#333',
  },
});

export default TeamModal;

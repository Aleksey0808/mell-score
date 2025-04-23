import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
} from 'react-native';
import { useFont } from '../context/FontContext';

const defaultLogo = require('../../assets/elements/defaultLogo.png');
const customLogos = [
  require('../../assets/elements/logo/1.png'),
  require('../../assets/elements/logo/2.png'),
  require('../../assets/elements/logo/3.png'),
  require('../../assets/elements/logo/4.png'),
  require('../../assets/elements/logo/5.png'),
];
const backgroundImage = require('../../assets/elements/field.png'); // 🎯 Добавь свою фоновую картинку

const MatchCard = ({ team1, team2, score, goals, onPress, isDisabled }) => {
  const fonts = useFont();

  const getLogo = (logo) => {
    if (logo != null && typeof logo === 'number') {
      return customLogos[logo % customLogos.length];
    }
    if (typeof logo === 'string') {
      return { uri: logo };
    }
    return defaultLogo;
  };

  const renderTeamName = (team) => {
    if (!team) return 'Не выбрано';
    if (typeof team !== 'object') return String(team);
    return team.name || 'Не выбрано';
  };

  const getGoalCounts = (goalList = []) => {
    const countMap = {};
    for (const goal of goalList) {
      if (goal?.player) {
        countMap[goal.player] = (countMap[goal.player] || 0) + (goal.count || 1);
      }
    }
    return Object.entries(countMap); 
  };

  return (
    <TouchableOpacity
      style={[styles.card, isDisabled && styles.disabled]}
      onPress={onPress}
      disabled={isDisabled}
    >
      <ImageBackground source={backgroundImage} style={styles.bg} imageStyle={{ borderRadius: 10 }}>
        <View style={styles.row}>
          <View style={styles.team}>
            <Image source={getLogo(team1?.logo)} style={styles.logo} />
            <Text style={[styles.teamName, { fontFamily: fonts.bold }]}>
              {renderTeamName(team1)}
            </Text>
            {getGoalCounts(goals?.team1).map(([player, count], i) => (
              <Text key={i} style={[styles.goalText, { fontFamily: fonts.regular }]}>
                {player} - {count}
              </Text>
            ))}
          </View>

          <View style={styles.scoreContainer}>
            <Text style={[styles.score, { fontFamily: fonts.bold }]}>
              {score || '-'}
            </Text>
          </View>

          <View style={styles.team}>
            <Image source={getLogo(team2?.logo)} style={styles.logo} />
            <Text style={[styles.teamName, { fontFamily: fonts.bold }]}>
              {renderTeamName(team2)}
            </Text>
            {getGoalCounts(goals?.team2).map(([player, count], i) => (
              <Text key={i} style={[styles.goalText, { fontFamily: fonts.regular }]}>
                {player} - {count}
              </Text>
            ))}
          </View>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 10,
    marginVertical: 5,
    overflow: 'hidden',
  },
  bg: {
    // width: '100%',
    padding: 15,
  },
  disabled: {
    opacity: 0.5,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  team: {
    flex: 1,
    alignItems: 'center',
  },
  logo: {
    width: 40,
    height: 40,
    // borderRadius: 20,
    marginBottom: 5,
  },
  teamName: {
    fontSize: 14,
    color: '#fff',
    marginBottom: 5,
    textAlign: 'center',
  },
  scoreContainer: {
    backgroundColor: '#FFFFFF33',
    // width: 50,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
    paddingHorizontal: 20,
  },
  score: {
    fontSize: 24,
    color: '#fff',
  },
  goalText: {
    fontSize: 12,
    color: '#fff',
    textAlign: 'center',
    marginTop: 2,
  },
});

export default MatchCard;

import React, { useContext } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import * as Progress from 'react-native-progress';
import { ChampionshipContext } from '../context/ChampionshipContext';

const defaultLogo = require('../../assets/ChampionshipCard/default.png');
const MAX_GOALS = 50;

const ChampionshipCard = ({ championship, fonts }) => {
  const { matches } = useContext(ChampionshipContext);

  const relatedMatches = matches.filter(m => m.championshipId === championship.id);

  const totalGoals = relatedMatches.reduce((sum, match) => {
    const g1 = match.goals?.team1?.reduce((acc, g) => acc + (g.count || 1), 0) || 0;
    const g2 = match.goals?.team2?.reduce((acc, g) => acc + (g.count || 1), 0) || 0;
    return sum + g1 + g2;
  }, 0);

  const progress = Math.min(totalGoals / MAX_GOALS, 1);
  const progressPercent = Math.round(progress * 100);

  return (
    <View style={styles.card}>
      <Image
        source={
          typeof championship.logo === 'string'
            ? { uri: championship.logo }
            : defaultLogo
        }
        style={styles.banner}
        resizeMode="cover"
      />
      <View style={styles.content}>
        <Text style={[styles.title, { fontFamily: fonts.bold }]}>
          {championship.name}
        </Text>
        <View style={styles.progressRow}>
          <Progress.Bar
            progress={progress}
            width={null}
            height={8}
            color="#FFD700"
            unfilledColor="#e0e0e0"
            borderWidth={0}
            style={styles.progressBar}
          />
          <Text style={[styles.percent, { fontFamily: fonts.regular }]}>
            {progressPercent}%
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 2,
    borderColor: '#FFD700',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 15,
    padding: 10,
    backgroundColor: '#F6F6F6',
  },
  banner: {
    width: '100%',
    height: 200,
  },
  content: {
    padding: 12,
  },
  title: {
    fontSize: 18,
    color: '#333',
    marginBottom: 10,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBar: {
    flex: 1,
    marginRight: 10,
    borderRadius: 5,
  },
  percent: {
    fontSize: 14,
    color: '#333',
    width: 40,
    textAlign: 'right',
  },
});

export default ChampionshipCard;

import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const ChampionshipContext = createContext();

export const ChampionshipProvider = ({ children }) => {
  const [championships, setChampionships] = useState([]);
  const [teams, setTeams] = useState([]);
  const [matches, setMatches] = useState([]);

  const loadData = async () => {
    try {
      const storedChampionships = await AsyncStorage.getItem('championships');
      const storedTeams = await AsyncStorage.getItem('teams');
      const storedMatches = await AsyncStorage.getItem('matches');

      if (storedChampionships) {
        const parsedChampionships = JSON.parse(storedChampionships);
        setChampionships(parsedChampionships);
        console.log('Loaded championships:', parsedChampionships);
      }
      if (storedTeams) {
        const parsedTeams = JSON.parse(storedTeams);
        setTeams(parsedTeams);
        console.log('Loaded teams:', parsedTeams);
      }
      if (storedMatches) {
        const parsedMatches = JSON.parse(storedMatches);
        setMatches(parsedMatches);
        console.log('Loaded matches:', parsedMatches);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const saveChampionships = async (updatedChampionships) => {
    try {
      await AsyncStorage.setItem('championships', JSON.stringify(updatedChampionships));
      setChampionships(updatedChampionships);
      console.log('Saved championships:', updatedChampionships);
    } catch (error) {
      console.error('Error saving championships:', error);
    }
  };

  const saveTeams = async (updatedTeams) => {
    try {
      await AsyncStorage.setItem('teams', JSON.stringify(updatedTeams));
      setTeams(updatedTeams);
      console.log('Saved teams:', updatedTeams);
    } catch (error) {
      console.error('Error saving teams:', error);
    }
  };

  const saveMatches = async (updatedMatches) => {
    try {
      await AsyncStorage.setItem('matches', JSON.stringify(updatedMatches));
      setMatches(updatedMatches);
      console.log('Saved matches:', updatedMatches);
    } catch (error) {
      console.error('Error saving matches:', error);
    }
  };

  const addChampionship = (championship) => {
    const updatedChampionships = [...championships, championship];
    saveChampionships(updatedChampionships);
  };

  const addTeam = (team) => {
    const updatedTeams = [...teams, team];
    saveTeams(updatedTeams);
  };

  const addMatch = (championshipId, team1Id, team2Id) => {
    const newMatch = {
      id: Date.now(),
      championshipId,
      team1Id,
      team2Id,
      score: '0:0',
      goals: { team1: [], team2: [] },
    };
    const updatedMatches = [...matches, newMatch];
    saveMatches(updatedMatches);
  };

  const updateMatch = (matchId, score, goals) => {
    const updatedMatches = matches.map((match) =>
      match.id === matchId ? { ...match, score, goals } : match
    );
    saveMatches(updatedMatches);
  };

  const clearStorage = async () => {
    try {
      await AsyncStorage.clear();
      setChampionships([]);
      setTeams([]);
      setMatches([]);
      console.log('AsyncStorage cleared');
    } catch (error) {
      console.error('Error clearing AsyncStorage:', error);
    }
  };

  return (
    <ChampionshipContext.Provider
      value={{
        championships,
        teams,
        matches,
        addChampionship,
        addTeam,
        addMatch,
        updateMatch,
        clearStorage,
        saveChampionships
      }}
    >
      {children}
    </ChampionshipContext.Provider>
  );
};
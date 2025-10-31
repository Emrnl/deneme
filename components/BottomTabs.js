import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const BottomTabs = ({ navigation }) => {
  const tabs = [
    { name: 'Home', icon: 'home', label: 'Home' },
    { name: 'Search', icon: 'search', label: 'Search' },
    { name: 'JoinGame', icon: 'add-circle', label: 'Join Game' },
    { name: 'Activity', icon: 'notifications', label: 'Activity' },
    { name: 'Profile', icon: 'person', label: 'Profile' },
  ];

  const [activeTab, setActiveTab] = React.useState('Home');

  return (
    <View style={styles.container}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab.name}
          style={styles.tab}
          onPress={() => setActiveTab(tab.name)}
        >
          <Ionicons
            name={activeTab === tab.name ? tab.icon : `${tab.icon}-outline`}
            size={24}
            color="#FFFFFF"
          />
          <Text style={styles.tabLabel}>{tab.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#000000',
    borderTopWidth: 1,
    borderTopColor: '#333333',
    paddingVertical: 8,
    paddingHorizontal: 10,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tab: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  tabLabel: {
    color: '#FFFFFF',
    fontSize: 10,
    marginTop: 4,
  },
});

export default BottomTabs;


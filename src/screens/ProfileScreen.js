import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Switch, Modal, TextInput, FlatList } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileScreen() {
  const [showSettings, setShowSettings] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showWashHistory, setShowWashHistory] = useState(false);
  const [settings, setSettings] = useState({
    notifications: true,
    emailUpdates: false,
    smsReminders: true,
    darkMode: true,
    locationServices: true,
    biometricLogin: false,
  });

  const [user, setUser] = useState({
    name: 'Titelo Maleka',
    email: 'titelo_maleka@icloud.com',
    phone: '+27 12 345 6789',
    level: 3,
    levelName: 'Drip Master',
    points: 850,
    pointsToNextLevel: 150,
    totalWashes: 24,
    badgesEarned: 3,
  });

  const [editForm, setEditForm] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
  });

  const washHistory = [
    {
      id: '1',
      service: 'Premium Drip',
      car: 'BMW 3 Series',
      date: '2024-01-15',
      time: '14:30',
      price: 'R249',
      status: 'Completed',
      rating: 5,
    },
    {
      id: '2',
      service: 'Basic Wash',
      car: 'Mercedes C-Class',
      date: '2024-01-10',
      time: '10:00',
      price: 'R99',
      status: 'Completed',
      rating: 4,
    },
    {
      id: '3',
      service: 'Ultimate Shine',
      car: 'BMW 3 Series',
      date: '2024-01-05',
      time: '16:15',
      price: 'R399',
      status: 'Completed',
      rating: 5,
    },
    {
      id: '4',
      service: 'Premium Drip',
      car: 'Mercedes C-Class',
      date: '2024-01-02',
      time: '11:45',
      price: 'R249',
      status: 'Completed',
      rating: 5,
    },
    {
      id: '5',
      service: 'Basic Wash',
      car: 'BMW 3 Series',
      date: '2023-12-28',
      time: '09:30',
      price: 'R99',
      status: 'Completed',
      rating: 4,
    },
  ];

  const achievements = [
    {
      id: '1',
      name: 'Early Bird',
      description: '5 Wash Streak',
      earned: true,
      icon: 'weather-sunny',
      progress: 5,
      required: 5,
    },
    {
      id: '2',
      name: 'Premium Fan',
      description: '10 Wash Master',
      earned: false,
      icon: 'star',
      progress: 8,
      required: 10,
    },
    {
      id: '3',
      name: 'Drip Legend',
      description: '20 Washes',
      earned: false,
      icon: 'crown',
      progress: 12,
      required: 20,
    },
  ];

  const rewardIconMap = {
    gift: 'gift',
    diamond: 'diamond',
    lightning: 'lightning-bolt',
  };

  const getLevelColor = (level) => {
    const colors = {
      1: '#ff6b35',
      2: '#1a73e8', 
      3: '#34a853',
      4: '#9c27b0',
      5: '#fbbc04'
    };
    return colors[level] || '#666';
  };

  const toggleSetting = (setting) => {
    setSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  const handleSaveProfile = () => {
    setUser(prev => ({
      ...prev,
      name: editForm.name,
      email: editForm.email,
      phone: editForm.phone,
    }));
    setShowEditProfile(false);
  };

  const handleCancelEdit = () => {
    setEditForm({
      name: user.name,
      email: user.email,
      phone: user.phone,
    });
    setShowEditProfile(false);
  };

  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, index) => (
      <MaterialCommunityIcons
        key={index}
        name={index < rating ? "star" : "star-outline"}
        size={16}
        color={index < rating ? "#FFD700" : "#C4C4C4"}
      />
    ));
  };

  const settingsOptions = [
    {
      id: '1',
      title: 'Push Notifications',
      subtitle: 'Receive booking reminders and promotions',
      icon: 'bell',
      type: 'switch',
      value: settings.notifications,
      onToggle: () => toggleSetting('notifications')
    },
    {
      id: '2',
      title: 'Email Updates',
      subtitle: 'Get weekly wash reports and offers',
      icon: 'email',
      type: 'switch',
      value: settings.emailUpdates,
      onToggle: () => toggleSetting('emailUpdates')
    },
    {
      id: '3',
      title: 'SMS Reminders',
      subtitle: 'Text messages for upcoming bookings',
      icon: 'message-text',
      type: 'switch',
      value: settings.smsReminders,
      onToggle: () => toggleSetting('smsReminders')
    },
    {
      id: '4',
      title: 'Dark Mode',
      subtitle: 'Use dark theme across the app',
      icon: 'theme-light-dark',
      type: 'switch',
      value: settings.darkMode,
      onToggle: () => toggleSetting('darkMode')
    },
    {
      id: '5',
      title: 'Location Services',
      subtitle: 'Find nearby wash stations',
      icon: 'map-marker',
      type: 'switch',
      value: settings.locationServices,
      onToggle: () => toggleSetting('locationServices')
    },
    {
      id: '6',
      title: 'Biometric Login',
      subtitle: 'Use fingerprint or face ID',
      icon: 'fingerprint',
      type: 'switch',
      value: settings.biometricLogin,
      onToggle: () => toggleSetting('biometricLogin')
    },
    {
      id: '7',
      title: 'Payment Methods',
      subtitle: 'Manage your saved payment cards',
      icon: 'credit-card',
      type: 'navigation',
      onPress: () => alert('Payment Methods')
    },
    {
      id: '8',
      title: 'Privacy Policy',
      subtitle: 'View our privacy practices',
      icon: 'shield-account',
      type: 'navigation',
      onPress: () => alert('Privacy Policy')
    },
    {
      id: '9',
      title: 'Terms of Service',
      subtitle: 'Read our terms and conditions',
      icon: 'file-document',
      type: 'navigation',
      onPress: () => alert('Terms of Service')
    },
    {
      id: '10',
      title: 'Contact Support',
      subtitle: 'Get help with your account',
      icon: 'help-circle',
      type: 'navigation',
      onPress: () => alert('Contact Support')
    },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scrollView}>
        {/* Profile Header */}
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user.name.charAt(0)}</Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userEmail}>{user.email}</Text>
            <View style={styles.levelBadge}>
              <Text style={styles.levelText}>
                Level {user.level} {user.levelName}
              </Text>
            </View>
          </View>
        </View>

        {/* Drip Points */}
        <View style={styles.pointsCard}>
          <Text style={styles.pointsTitle}>Drip Points</Text>
          <View style={styles.pointsContainer}>
            <Text style={styles.pointsNumber}>{user.points}</Text>
            <View style={styles.pointsProgress}>
              <View style={styles.progressBar}>
                <View 
                  style={[
                    styles.progressFill,
                    { 
                      width: `${(user.points / 1000) * 100}%`,
                      backgroundColor: getLevelColor(user.level)
                    }
                  ]} 
                />
              </View>
              <Text style={styles.pointsToNext}>
                {user.pointsToNextLevel} points to Level {user.level + 1}
              </Text>
            </View>
          </View>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{user.totalWashes}</Text>
            <Text style={styles.statLabel}>Total Washes</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{user.badgesEarned}</Text>
            <Text style={styles.statLabel}>Badges Earned</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{user.level}</Text>
            <Text style={styles.statLabel}>Current Level</Text>
          </View>
        </View>

        {/* Achievements */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          {achievements.map((achievement) => (
            <View 
              key={achievement.id} 
              style={[
                styles.achievementCard,
                !achievement.earned && styles.lockedAchievement
              ]}
            >
              <View style={styles.achievementHeader}>
                <View style={styles.achievementIconContainer}>
                  <MaterialCommunityIcons 
                    name={achievement.icon} 
                    size={20} 
                    color={achievement.earned ? "#32F1FF" : "#666"} 
                  />
                </View>
                <View style={styles.achievementInfo}>
                  <Text style={styles.achievementName}>{achievement.name}</Text>
                  <Text style={styles.achievementDescription}>
                    {achievement.description}
                  </Text>
                  {!achievement.earned && (
                    <Text style={styles.progressText}>
                      Progress: {achievement.progress}/{achievement.required}
                    </Text>
                  )}
                </View>
                {achievement.earned ? (
                  <View style={styles.earnedBadge}>
                    <Text style={styles.earnedBadgeText}>✓ Earned</Text>
                  </View>
                ) : (
                  <View style={styles.lockedBadge}>
                    <MaterialCommunityIcons name="lock" size={16} color="#C4C4C4" />
                    <Text style={styles.lockedBadgeText}>Locked</Text>
                  </View>
                )}
              </View>
              {!achievement.earned && (
                <View style={styles.achievementProgress}>
                  <View style={styles.progressBar}>
                    <View 
                      style={[
                        styles.progressFill,
                        { 
                          width: `${(achievement.progress / achievement.required) * 100}%`,
                          backgroundColor: '#ccc'
                        }
                      ]} 
                    />
                  </View>
                </View>
              )}
            </View>
          ))}
        </View>

        {/* Rewards Info */}
        <View style={styles.rewardsSection}>
          <Text style={styles.rewardsTitle}>Unlock More Rewards</Text>
          <Text style={styles.rewardsText}>
            Keep washing to earn more points and unlock exclusive badges! 
            Reach Level 5 for a free Ultimate Shine wash.
          </Text>
          <View style={styles.rewardsGrid}>
            <View style={styles.rewardItem}>
              <MaterialCommunityIcons name={rewardIconMap.gift} size={24} color="#32F1FF" />
              <Text style={styles.rewardItemText}>Free Wash at Level 5</Text>
            </View>
            <View style={styles.rewardItem}>
              <MaterialCommunityIcons name={rewardIconMap.diamond} size={24} color="#32F1FF" />
              <Text style={styles.rewardItemText}>Exclusive Badges</Text>
            </View>
            <View style={styles.rewardItem}>
              <MaterialCommunityIcons name={rewardIconMap.lightning} size={24} color="#32F1FF" />
              <Text style={styles.rewardItemText}>Priority Booking</Text>
            </View>
          </View>
        </View>

        {/* Settings & Actions */}
        <View style={styles.actionsSection}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => setShowEditProfile(true)}
          >
            <MaterialCommunityIcons name="account-edit" size={20} color="#FFFFFF" style={styles.actionIcon} />
            <Text style={styles.actionButtonText}>Edit Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => setShowWashHistory(true)}
          >
            <MaterialCommunityIcons name="history" size={20} color="#FFFFFF" style={styles.actionIcon} />
            <Text style={styles.actionButtonText}>Wash History</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => setShowSettings(true)}
          >
            <MaterialCommunityIcons name="cog" size={20} color="#FFFFFF" style={styles.actionIcon} />
            <Text style={styles.actionButtonText}>Settings</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal
        visible={showEditProfile}
        animationType="slide"
        transparent={true}
        onRequestClose={handleCancelEdit}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Edit Profile</Text>
              <Text style={styles.modalSubtitle}>Update your personal information</Text>
              <TouchableOpacity 
                style={styles.closeButton}
                onPress={handleCancelEdit}
              >
                <MaterialCommunityIcons name="close" size={24} color="#C4C4C4" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.formContainer}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Full Name</Text>
                <TextInput
                  style={styles.textInput}
                  value={editForm.name}
                  onChangeText={(text) => setEditForm(prev => ({...prev, name: text}))}
                  placeholder="Enter your full name"
                  placeholderTextColor="#666"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Email Address</Text>
                <TextInput
                  style={styles.textInput}
                  value={editForm.email}
                  onChangeText={(text) => setEditForm(prev => ({...prev, email: text}))}
                  placeholder="Enter your email"
                  placeholderTextColor="#666"
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Phone Number</Text>
                <TextInput
                  style={styles.textInput}
                  value={editForm.phone}
                  onChangeText={(text) => setEditForm(prev => ({...prev, phone: text}))}
                  placeholder="Enter your phone number"
                  placeholderTextColor="#666"
                  keyboardType="phone-pad"
                />
              </View>

              <View style={styles.formButtons}>
                <TouchableOpacity style={styles.cancelFormButton} onPress={handleCancelEdit}>
                  <Text style={styles.cancelFormButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.saveButton} onPress={handleSaveProfile}>
                  <Text style={styles.saveButtonText}>Save Changes</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Wash History Modal */}
      <Modal
        visible={showWashHistory}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowWashHistory(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Wash History</Text>
              <Text style={styles.modalSubtitle}>Your recent car wash bookings</Text>
              <TouchableOpacity 
                style={styles.closeButton}
                onPress={() => setShowWashHistory(false)}
              >
                <MaterialCommunityIcons name="close" size={24} color="#C4C4C4" />
              </TouchableOpacity>
            </View>

            <FlatList
              data={washHistory}
              keyExtractor={(item) => item.id}
              style={styles.historyList}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <View style={styles.historyItem}>
                  <View style={styles.historyHeader}>
                    <View style={styles.historyService}>
                      <MaterialCommunityIcons name="car-wash" size={20} color="#32F1FF" />
                      <Text style={styles.serviceName}>{item.service}</Text>
                    </View>
                    <Text style={styles.historyPrice}>{item.price}</Text>
                  </View>
                  
                  <View style={styles.historyDetails}>
                    <Text style={styles.historyCar}>{item.car}</Text>
                    <Text style={styles.historyDateTime}>
                      {item.date} at {item.time}
                    </Text>
                  </View>

                  <View style={styles.historyFooter}>
                    <View style={styles.ratingContainer}>
                      {renderStars(item.rating)}
                    </View>
                    <View style={styles.statusBadge}>
                      <Text style={styles.statusText}>{item.status}</Text>
                    </View>
                  </View>
                </View>
              )}
              ListEmptyComponent={
                <View style={styles.emptyHistory}>
                  <MaterialCommunityIcons name="car-wash" size={64} color="#C4C4C4" />
                  <Text style={styles.emptyHistoryText}>No wash history yet</Text>
                  <Text style={styles.emptyHistorySubtext}>Book your first wash to see it here!</Text>
                </View>
              }
            />
          </View>
        </View>
      </Modal>

      {/* Settings Modal */}
      <Modal
        visible={showSettings}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowSettings(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Settings</Text>
              <Text style={styles.modalSubtitle}>Manage your app preferences</Text>
              <TouchableOpacity 
                style={styles.closeButton}
                onPress={() => setShowSettings(false)}
              >
                <MaterialCommunityIcons name="close" size={24} color="#C4C4C4" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.settingsList}>
              {settingsOptions.map((item) => (
                <View key={item.id} style={styles.settingItem}>
                  <View style={styles.settingLeft}>
                    <View style={styles.settingIconContainer}>
                      <MaterialCommunityIcons name={item.icon} size={20} color="#32F1FF" />
                    </View>
                    <View style={styles.settingInfo}>
                      <Text style={styles.settingTitle}>{item.title}</Text>
                      <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
                    </View>
                  </View>
                  
                  {item.type === 'switch' ? (
                    <Switch
                      value={item.value}
                      onValueChange={item.onToggle}
                      trackColor={{ false: '#767577', true: '#00BFFF' }}
                      thumbColor={item.value ? '#FFFFFF' : '#f4f3f4'}
                      ios_backgroundColor="#3e3e3e"
                    />
                  ) : (
                    <TouchableOpacity onPress={item.onPress}>
                      <MaterialCommunityIcons name="chevron-right" size={24} color="#C4C4C4" />
                    </TouchableOpacity>
                  )}
                </View>
              ))}
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity style={styles.logoutButton}>
                <MaterialCommunityIcons name="logout" size={20} color="#FF6B6B" />
                <Text style={styles.logoutButtonText}>Log Out</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0F1F',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#0A0F1F',
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#071226',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
    borderWidth: 1,
    borderColor: '#00BFFF',
    shadowColor: '#32F1FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  avatarText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  userEmail: {
    fontSize: 14,
    color: '#C4C4C4',
    opacity: 0.95,
    marginBottom: 8,
  },
  levelBadge: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: 'rgba(0,191,255,0.12)',
  },
  levelText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  pointsCard: {
    backgroundColor: '#071226',
    margin: 15,
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#00BFFF',
    shadowColor: '#32F1FF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.09,
    shadowRadius: 10,
    elevation: 4,
  },
  pointsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 15,
  },
  pointsContainer: {
    alignItems: 'center',
  },
  pointsNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#5EBEFF',
    marginBottom: 15,
  },
  pointsProgress: {
    width: '100%',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#0F1724',
    borderRadius: 4,
    marginBottom: 8,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
    backgroundColor: '#32F1FF',
  },
  pointsToNext: {
    fontSize: 14,
    color: '#C4C4C4',
    textAlign: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    padding: 15,
    paddingTop: 0,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#071226',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#00BFFF',
    shadowColor: '#32F1FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#5EBEFF',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#C4C4C4',
    textAlign: 'center',
  },
  section: {
    padding: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#FFFFFF',
  },
  achievementCard: {
    backgroundColor: '#071226',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#00BFFF',
    shadowColor: '#32F1FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  lockedAchievement: {
    opacity: 0.85,
  },
  achievementHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  achievementIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(50,241,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
    borderWidth: 1,
    borderColor: 'rgba(0,191,255,0.12)',
  },
  achievementInfo: {
    flex: 1,
  },
  achievementName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  achievementDescription: {
    fontSize: 14,
    color: '#C4C4C4',
    marginBottom: 4,
  },
  progressText: {
    fontSize: 12,
    color: '#C4C4C4',
  },
  earnedBadge: {
    backgroundColor: '#34a853',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  earnedBadgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  lockedBadge: {
    backgroundColor: '#0F1724',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#00BFFF',
    flexDirection: 'row',
    alignItems: 'center',
  },
  lockedBadgeText: {
    color: '#C4C4C4',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  achievementProgress: {
    marginTop: 10,
  },
  rewardsSection: {
    backgroundColor: '#071226',
    margin: 15,
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#00BFFF',
    shadowColor: '#32F1FF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  rewardsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
  },
  rewardsText: {
    fontSize: 14,
    color: '#C4C4C4',
    lineHeight: 20,
    marginBottom: 15,
  },
  rewardsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rewardItem: {
    alignItems: 'center',
    flex: 1,
  },
  rewardItemText: {
    fontSize: 12,
    color: '#C4C4C4',
    textAlign: 'center',
    marginTop: 5,
  },
  actionsSection: {
    padding: 15,
    paddingTop: 0,
  },
  actionButton: {
    backgroundColor: '#007BFF',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0,191,255,0.12)',
    shadowColor: '#00EFFF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.16,
    shadowRadius: 12,
    elevation: 4,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  actionIcon: {
    marginRight: 8,
  },
  actionButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  // Modal Styles
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
  },
  modalContent: {
    flex: 1,
    backgroundColor: '#0A0F1F',
    marginTop: 50,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'hidden',
  },
  modalHeader: {
    backgroundColor: '#071226',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#00BFFF',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  modalSubtitle: {
    fontSize: 16,
    color: '#C4C4C4',
    textAlign: 'center',
  },
  closeButton: {
    position: 'absolute',
    right: 20,
    top: 20,
    padding: 5,
  },
  // Edit Profile Styles
  formContainer: {
    flex: 1,
    padding: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  textInput: {
    backgroundColor: '#0F1724',
    borderWidth: 1,
    borderColor: '#00BFFF',
    borderRadius: 8,
    padding: 15,
    color: '#FFFFFF',
    fontSize: 16,
  },
  formButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  cancelFormButton: {
    flex: 1,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#00BFFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginRight: 10,
  },
  cancelFormButtonText: {
    color: '#00BFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#007BFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginLeft: 10,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  // Wash History Styles
  historyList: {
    flex: 1,
    padding: 15,
  },
  historyItem: {
    backgroundColor: '#071226',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#00BFFF',
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  historyService: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  serviceName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginLeft: 8,
  },
  historyPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#5EBEFF',
  },
  historyDetails: {
    marginBottom: 10,
  },
  historyCar: {
    fontSize: 14,
    color: '#C4C4C4',
    marginBottom: 4,
  },
  historyDateTime: {
    fontSize: 12,
    color: '#C4C4C4',
  },
  historyFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
  },
  statusBadge: {
    backgroundColor: '#34a853',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  emptyHistory: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyHistoryText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyHistorySubtext: {
    fontSize: 14,
    color: '#C4C4C4',
    textAlign: 'center',
  },
  // Settings Styles
  settingsList: {
    flex: 1,
    padding: 15,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#071226',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#00BFFF',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(50,241,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: 'rgba(0,191,255,0.12)',
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 12,
    color: '#C4C4C4',
  },
  modalFooter: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#00BFFF',
  },
  logoutButton: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,107,107,0.1)',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,107,107,0.3)',
  },
  logoutButtonText: {
    color: '#FF6B6B',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});
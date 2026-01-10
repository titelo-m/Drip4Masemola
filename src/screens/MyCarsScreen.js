import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Modal, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MyCarsScreen() {
  const navigation = useNavigation();
  const [cars, setCars] = useState([
    {
      id: '1',
      make: 'BMW',
      model: '3 Series',
      year: '2020',
      plate: 'ABC 123 GP',
      lastWash: '2 days ago',
      washes: 12,
      level: 3,
    },
    {
      id: '2',
      make: 'Mercedes',
      model: 'C-Class',
      year: '2019',
      plate: 'XYZ 789 GP',
      lastWash: '1 week ago',
      washes: 8,
      level: 2,
    }
  ]);

  const [showAddCarModal, setShowAddCarModal] = useState(false);
  const [newCar, setNewCar] = useState({
    make: '',
    model: '',
    year: '',
    plate: ''
  });

  const addNewCar = () => {
    setShowAddCarModal(true);
  };

  const handleSaveCar = () => {
    if (newCar.make && newCar.model && newCar.year && newCar.plate) {
      const car = {
        id: Date.now().toString(),
        make: newCar.make,
        model: newCar.model,
        year: newCar.year,
        plate: newCar.plate,
        lastWash: 'Never',
        washes: 0,
        level: 1,
      };
      
      setCars([...cars, car]);
      setNewCar({ make: '', model: '', year: '', plate: '' });
      setShowAddCarModal(false);
    } else {
      alert('Please fill in all fields');
    }
  };

  const handleCancel = () => {
    setNewCar({ make: '', model: '', year: '', plate: '' });
    setShowAddCarModal(false);
  };

  const bookWash = (car) => {
    navigation.navigate('Book', { 
      carDetails: `${car.make} ${car.model}`,
      carPlate: car.plate
    });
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

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Cars</Text>
          <Text style={styles.headerSubtitle}>Track your vehicles and wash history</Text>
        </View>

        {/* Cars List */}
        <View style={styles.carsContainer}>
          {cars.map((car) => (
            <View key={car.id} style={styles.carCard}>
              {/* Car Header */}
              <View style={styles.carHeader}>
                <View style={styles.carInfo}>
                  <View style={styles.carIconContainer}>
                    <MaterialCommunityIcons 
                      name="car" 
                      size={32} 
                      color="#32F1FF" 
                    />
                  </View>
                  <View>
                    <Text style={styles.carName}>{car.make} {car.model}</Text>
                    <Text style={styles.carDetails}>{car.year} · {car.plate}</Text>
                  </View>
                </View>
                <View style={styles.levelBadge}>
                  <Text style={[styles.levelText, { color: getLevelColor(car.level) }]}>
                    Level {car.level}
                  </Text>
                </View>
              </View>

              {/* Last Wash Info */}
              <View style={styles.washInfo}>
                <Text style={styles.lastWash}>Last wash: {car.lastWash}</Text>
                <View style={styles.washProgress}>
                  <View style={styles.progressBar}>
                    <View 
                      style={[
                        styles.progressFill,
                        { 
                          width: `${(car.washes % 5) * 20}%`,
                          backgroundColor: getLevelColor(car.level)
                        }
                      ]} 
                    />
                  </View>
                  <Text style={styles.washCount}>{car.washes} washes</Text>
                </View>
              </View>

              {/* Recent Activity */}
              <View style={styles.activitySection}>
                <Text style={styles.activityTitle}>Recent Activity</Text>
                <View style={styles.activityList}>
                  <Text style={styles.activityItem}>• Basic Wash - {car.lastWash}</Text>
                  <Text style={styles.activityItem}>• Premium Drip - 1 week ago</Text>
                  <Text style={styles.activityItem}>• Basic Wash - 2 weeks ago</Text>
                </View>
              </View>

              {/* Action Buttons */}
              <View style={styles.actionButtons}>
                <TouchableOpacity 
                  style={styles.bookButton}
                  onPress={() => bookWash(car)}
                >
                  <Text style={styles.bookButtonText}>Book Wash</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Add New Car */}
        <TouchableOpacity style={styles.addCarCard} onPress={addNewCar}>
          <View style={styles.addCarContent}>
            <MaterialCommunityIcons name="plus-circle" size={32} color="#00BFFF" />
            <Text style={styles.addCarText}>Add New Car</Text>
          </View>
        </TouchableOpacity>

        {/* Rewards Progress */}
        <View style={styles.rewardsSection}>
          <Text style={styles.sectionTitle}>Wash Progress</Text>
          <View style={styles.rewardsGrid}>
            <View style={styles.rewardCard}>
              <Text style={styles.rewardLevel}>Level 3</Text>
              <Text style={styles.rewardWashes}>12 washes</Text>
              <View style={[styles.rewardBadge, { backgroundColor: getLevelColor(3) }]}>
                <MaterialCommunityIcons name="trophy" size={24} color="#FFFFFF" />
              </View>
            </View>
            <View style={styles.rewardCard}>
              <Text style={styles.rewardLevel}>Level 2</Text>
              <Text style={styles.rewardWashes}>8 washes</Text>
              <View style={[styles.rewardBadge, { backgroundColor: getLevelColor(2) }]}>
                <MaterialCommunityIcons name="star" size={24} color="#FFFFFF" />
              </View>
            </View>
          </View>
          
          <View style={styles.progressInfo}>
            <MaterialCommunityIcons name="target" size={20} color="#32F1FF" style={styles.targetIcon} />
            <Text style={styles.progressText}>Next: Level 4 at 15 washes</Text>
            <Text style={styles.progressSubtext}>
              Keep washing to unlock exclusive rewards!
            </Text>
          </View>
        </View>

        {/* Add Car Modal */}
        <Modal
          visible={showAddCarModal}
          animationType="slide"
          transparent={true}
          onRequestClose={handleCancel}
        >
          <KeyboardAvoidingView 
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.modalContainer}
          >
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Add New Car</Text>
                <Text style={styles.modalSubtitle}>Enter your car details</Text>
              </View>

              <View style={styles.form}>
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Make</Text>
                  <TextInput
                    style={styles.textInput}
                    placeholder="e.g., BMW, Toyota, Mercedes"
                    placeholderTextColor="#666"
                    value={newCar.make}
                    onChangeText={(text) => setNewCar({...newCar, make: text})}
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Model</Text>
                  <TextInput
                    style={styles.textInput}
                    placeholder="e.g., 3 Series, Camry, C-Class"
                    placeholderTextColor="#666"
                    value={newCar.model}
                    onChangeText={(text) => setNewCar({...newCar, model: text})}
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Year</Text>
                  <TextInput
                    style={styles.textInput}
                    placeholder="e.g., 2020"
                    placeholderTextColor="#666"
                    keyboardType="numeric"
                    value={newCar.year}
                    onChangeText={(text) => setNewCar({...newCar, year: text})}
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>License Plate</Text>
                  <TextInput
                    style={styles.textInput}
                    placeholder="e.g., ABC 123 GP"
                    placeholderTextColor="#666"
                    value={newCar.plate}
                    onChangeText={(text) => setNewCar({...newCar, plate: text})}
                  />
                </View>
              </View>

              <View style={styles.modalButtons}>
                <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.saveButton} onPress={handleSaveCar}>
                  <Text style={styles.saveButtonText}>Save Car</Text>
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAvoidingView>
        </Modal>
      </ScrollView>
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
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#C4C4C4',
    opacity: 0.95,
  },
  carsContainer: {
    padding: 15,
  },
  carCard: {
    backgroundColor: '#071226',
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#00BFFF',
    shadowColor: '#32F1FF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  carHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  carInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  carIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#0F1724',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: 'rgba(0,191,255,0.06)',
  },
  carName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  carDetails: {
    fontSize: 14,
    color: '#C4C4C4',
    marginTop: 2,
  },
  levelBadge: {
    backgroundColor: '#071226',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#00BFFF',
  },
  levelText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#5EBEFF',
  },
  washInfo: {
    marginBottom: 15,
  },
  lastWash: {
    fontSize: 14,
    color: '#C4C4C4',
    marginBottom: 8,
  },
  washProgress: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: '#0F1724',
    borderRadius: 3,
    marginRight: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  washCount: {
    fontSize: 12,
    color: '#C4C4C4',
    fontWeight: '600',
  },
  activitySection: {
    marginBottom: 15,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  activityList: {
    backgroundColor: '#071226',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#00BFFF',
  },
  activityItem: {
    fontSize: 14,
    color: '#C4C4C4',
    marginBottom: 4,
  },
  actionButtons: {
    flexDirection: 'row',
  },
  bookButton: {
    backgroundColor: '#007BFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    flex: 1,
    alignItems: 'center',
    shadowColor: '#00EFFF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.16,
    shadowRadius: 12,
    elevation: 4,
  },
  bookButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  addCarCard: {
    backgroundColor: '#071226',
    margin: 15,
    padding: 25,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#00BFFF',
    borderStyle: 'dashed',
    alignItems: 'center',
  },
  addCarContent: {
    alignItems: 'center',
  },
  addCarText: {
    fontSize: 18,
    color: '#00BFFF',
    fontWeight: 'bold',
    marginTop: 8,
  },
  rewardsSection: {
    padding: 15,
    paddingTop: 0,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#FFFFFF',
  },
  rewardsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  rewardCard: {
    backgroundColor: '#071226',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#00BFFF',
    shadowColor: '#32F1FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  rewardLevel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  rewardWashes: {
    fontSize: 12,
    color: '#C4C4C4',
    marginBottom: 10,
  },
  rewardBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressInfo: {
    backgroundColor: '#071226',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#00BFFF',
  },
  targetIcon: {
    marginBottom: 8,
  },
  progressText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  progressSubtext: {
    fontSize: 14,
    color: '#C4C4C4',
    textAlign: 'center',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#071226',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#00BFFF',
    padding: 20,
    shadowColor: '#32F1FF',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 10,
  },
  modalHeader: {
    alignItems: 'center',
    marginBottom: 25,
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
  form: {
    marginBottom: 25,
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
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#00BFFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginRight: 10,
  },
  cancelButtonText: {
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
    shadowColor: '#00EFFF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.16,
    shadowRadius: 12,
    elevation: 4,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
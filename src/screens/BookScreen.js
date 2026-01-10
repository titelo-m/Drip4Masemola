import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, FlatList, Modal } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRoute, useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BookScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedCar, setSelectedCar] = useState(null);
  const [showCarSelection, setShowCarSelection] = useState(false);

  // Mock cars data - in a real app, this would come from your MyCarsScreen state or global state
  const cars = [
    {
      id: '1',
      make: 'BMW',
      model: '3 Series',
      year: '2020',
      plate: 'ABC 123 GP',
    },
    {
      id: '2',
      make: 'Mercedes',
      model: 'C-Class',
      year: '2019',
      plate: 'XYZ 789 GP',
    }
  ];

  // Services with dynamic pricing based on special offers
  const services = [
    {
      id: '1',
      name: 'Basic Wash',
      price: 'R99',
      discountedPrice: 'R99',
      duration: '15 min',
      features: ['Exterior wash', 'Wheel clean', 'Quick dry']
    },
    {
      id: '2',
      name: 'Premium Drip',
      price: route.params?.hasSpecialOffer ? 'R199' : 'R249', // Apply discount if special offer
      discountedPrice: 'R199',
      duration: '30 min',
      features: ['Full exterior', 'Interior vacuum', 'Dashboard clean', 'Tire shine', 'Wax coating'],
      popular: true
    },
    {
      id: '3',
      name: 'Ultimate Shine',
      price: 'R399',
      discountedPrice: 'R399',
      duration: '45 min',
      features: ['Premium wash', 'Deep interior', 'Engine clean', 'Polish & wax', 'Leather treatment']
    }
  ];

  const serviceIconMap = {
    'Basic Wash': 'water',
    'Premium Drip': 'shield',
    'Ultimate Shine': 'star-four-points',
  };

  const timeSlots = [
    '08:00', '09:00', '10:00', '11:00', '12:00', 
    '13:00', '14:00', '15:00', '16:00', '17:00'
  ];

  const generateDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(today.getDate() + i);
      dates.push({
        id: i.toString(),
        date: date.getDate(),
        day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][date.getDay()],
        fullDate: date
      });
    }
    return dates;
  };

  const dates = generateDates();

  const handleConfirmBooking = () => {
    if (selectedService && selectedDate && selectedTime && selectedCar) {
      const finalPrice = route.params?.hasSpecialOffer && selectedService.name === 'Premium Drip' 
        ? selectedService.discountedPrice 
        : selectedService.price;
      
      alert(`Booking Confirmed!\nService: ${selectedService.name}\nCar: ${selectedCar.make} ${selectedCar.model}\nDate: ${selectedDate.date}/${selectedDate.day}\nTime: ${selectedTime}\nTotal: ${finalPrice}`);
      
      // Reset selections after booking
      setSelectedService(null);
      setSelectedDate(null);
      setSelectedTime(null);
      setSelectedCar(null);
    } else {
      alert('Please select service, date, and time');
    }
  };

  const handleSelectCar = () => {
    setShowCarSelection(true);
  };

  const handleCarSelect = (car) => {
    setSelectedCar(car);
    setShowCarSelection(false);
  };

  const handleAddNewCar = () => {
    setShowCarSelection(false);
    navigation.navigate('My Cars');
  };

  useEffect(() => {
    // If coming from MyCarsScreen with car details, pre-select that car
    if (route?.params?.carDetails && route?.params?.carPlate) {
      const carFromParams = {
        id: 'from-params', // Temporary ID since we don't have the actual car ID
        make: route.params.carDetails.split(' ')[0], // Extract make from "BMW 3 Series"
        model: route.params.carDetails.split(' ').slice(1).join(' '), // Extract model
        plate: route.params.carPlate,
        year: '2020' // Default year since we don't have it from params
      };
      setSelectedCar(carFromParams);
    }

    // If coming from HomeScreen with service name, pre-select that service
    if (route?.params?.serviceName) {
      const initial = services.find((s) => s.name === route.params.serviceName);
      if (initial) {
        setSelectedService(initial);
      }
    }
  }, [route?.params]);

  const getServicePrice = (service) => {
    if (route.params?.hasSpecialOffer && service.name === 'Premium Drip') {
      return service.discountedPrice;
    }
    return service.price;
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Book a Wash</Text>
          <Text style={styles.headerSubtitle}>Select your service and time</Text>
        </View>

        {/* Pre-selected Car Display (if coming from MyCarsScreen) */}
        {selectedCar && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Selected Car</Text>
            <View style={styles.selectedCarCard}>
              <View style={styles.carInfo}>
                <View style={styles.carIconContainer}>
                  <MaterialCommunityIcons name="car" size={24} color="#32F1FF" />
                </View>
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={styles.carName}>{selectedCar.make} {selectedCar.model}</Text>
                  <Text style={styles.carDetails}>{selectedCar.year} · {selectedCar.plate}</Text>
                </View>
                <TouchableOpacity onPress={handleSelectCar}>
                  <Text style={styles.changeCarText}>Change</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}

        {/* Service Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Choose Wash Type</Text>
          {services.map((service) => (
            <TouchableOpacity
              key={service.id}
              style={[
                styles.serviceCard,
                selectedService?.id === service.id && styles.selectedServiceCard,
                service.popular && styles.popularServiceCard
              ]}
              onPress={() => setSelectedService(service)}
            >
              {service.popular && (
                <View style={styles.popularBadge}>
                  <Text style={styles.popularBadgeText}>POPULAR</Text>
                </View>
              )}
              <View style={styles.serviceHeader}>
                <View style={styles.serviceIconLeft}>
                  {MaterialCommunityIcons ? (
                    <MaterialCommunityIcons
                      name={serviceIconMap[service.name] || 'circle'}
                      size={18}
                      color="#32F1FF"
                    />
                  ) : (
                    <View style={styles.iconFallback} />
                  )}
                </View>

                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={styles.serviceName}>{service.name}</Text>
                  <Text style={styles.serviceDuration}>{service.duration}</Text>
                </View>
                <View style={styles.priceContainer}>
                  {route.params?.hasSpecialOffer && service.name === 'Premium Drip' && (
                    <Text style={styles.originalPrice}>R249</Text>
                  )}
                  <Text style={styles.servicePrice}>
                    {getServicePrice(service)}
                  </Text>
                </View>
              </View>
              <View style={styles.serviceFeatures}>
                {service.features.map((feature, index) => (
                  <Text key={index} style={styles.serviceFeature}>• {feature}</Text>
                ))}
              </View>
              {selectedService?.id === service.id && (
                <View style={styles.selectedIndicator}>
                  <Text style={styles.selectedIndicatorText}>✓ Selected</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Date Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pick a Date</Text>
          <View style={styles.calendarHeader}>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <Text key={day} style={styles.calendarDayHeader}>{day}</Text>
            ))}
          </View>
          <View style={styles.datesContainer}>
            {dates.map((date) => (
              <TouchableOpacity
                key={date.id}
                style={[
                  styles.dateCard,
                  selectedDate?.id === date.id && styles.selectedDateCard
                ]}
                onPress={() => setSelectedDate(date)}
              >
                <Text style={[
                  styles.dateNumber,
                  selectedDate?.id === date.id && styles.selectedDateNumber
                ]}>
                  {date.date}
                </Text>
                <Text style={[
                  styles.dateDay,
                  selectedDate?.id === date.id && styles.selectedDateDay
                ]}>
                  {date.day}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Time Selection */}
        {selectedDate && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Select Time</Text>
            <View style={styles.timeGrid}>
              {timeSlots.map((time, index) => (
                <TouchableOpacity
                  key={time}
                  style={[
                    styles.timeSlot,
                    selectedTime === time && styles.selectedTimeSlot
                  ]}
                  onPress={() => setSelectedTime(time)}
                >
                  <Text style={[
                    styles.timeText,
                    selectedTime === time && styles.selectedTimeText
                  ]}>
                    {time}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Car Selection (Only show if no car was pre-selected) */}
        {!selectedCar && (selectedService && selectedDate && selectedTime) && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Select Car</Text>
            <TouchableOpacity style={styles.selectCarCard} onPress={handleSelectCar}>
              <View style={styles.selectCarContent}>
                <MaterialCommunityIcons name="car-select" size={32} color="#00BFFF" />
                <Text style={styles.selectCarText}>Select a Car</Text>
                <Text style={styles.selectCarSubtext}>Choose which car to wash</Text>
              </View>
            </TouchableOpacity>
          </View>
        )}

        {/* Confirm Booking */}
        {(selectedService && selectedDate && selectedTime && selectedCar) && (
          <View style={styles.section}>
            <View style={styles.confirmSection}>
              <Text style={styles.confirmTitle}>Confirm Booking</Text>
              <View style={styles.bookingSummary}>
                <Text style={styles.summaryText}>Service: {selectedService.name}</Text>
                <Text style={styles.summaryText}>Car: {selectedCar.make} {selectedCar.model}</Text>
                <Text style={styles.summaryText}>Plate: {selectedCar.plate}</Text>
                <Text style={styles.summaryText}>Date: {selectedDate.date} {selectedDate.day}</Text>
                <Text style={styles.summaryText}>Time: {selectedTime}</Text>
                <Text style={styles.summaryText}>Duration: {selectedService.duration}</Text>
                <Text style={[styles.summaryText, styles.totalPrice]}>
                  Total: {route.params?.hasSpecialOffer && selectedService.name === 'Premium Drip' 
                    ? selectedService.discountedPrice 
                    : selectedService.price}
                </Text>
                {route.params?.hasSpecialOffer && selectedService.name === 'Premium Drip' && (
                  <Text style={styles.discountNote}>🎉 Weekend Special Applied! You saved R50</Text>
                )}
              </View>
              <TouchableOpacity style={styles.confirmButton} onPress={handleConfirmBooking}>
                <Text style={styles.confirmButtonText}>Confirm Booking</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Car Selection Modal */}
        <Modal
          visible={showCarSelection}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setShowCarSelection(false)}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Select Car</Text>
                <Text style={styles.modalSubtitle}>Choose which car to wash</Text>
              </View>

              <ScrollView style={styles.carsList}>
                {cars.map((car) => (
                  <TouchableOpacity
                    key={car.id}
                    style={[
                      styles.carOption,
                      selectedCar?.id === car.id && styles.selectedCarOption
                    ]}
                    onPress={() => handleCarSelect(car)}
                  >
                    <View style={styles.carOptionInfo}>
                      <View style={styles.carIconContainer}>
                        <MaterialCommunityIcons name="car" size={24} color="#32F1FF" />
                      </View>
                      <View style={{ flex: 1, marginLeft: 12 }}>
                        <Text style={styles.carOptionName}>{car.make} {car.model}</Text>
                        <Text style={styles.carOptionDetails}>{car.year} · {car.plate}</Text>
                      </View>
                      {selectedCar?.id === car.id && (
                        <MaterialCommunityIcons name="check-circle" size={24} color="#00BFFF" />
                      )}
                    </View>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <View style={styles.modalButtons}>
                <TouchableOpacity style={styles.addCarButton} onPress={handleAddNewCar}>
                  <MaterialCommunityIcons name="plus-circle" size={20} color="#00BFFF" />
                  <Text style={styles.addCarButtonText}>Add New Car</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.closeButton} 
                  onPress={() => setShowCarSelection(false)}
                >
                  <Text style={styles.closeButtonText}>Close</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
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
    borderBottomWidth: 1,
    borderBottomColor: '#00BFFF',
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
  section: {
    padding: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#FFFFFF',
  },
  // Selected Car Styles
  selectedCarCard: {
    backgroundColor: '#071226',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#00BFFF',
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
  changeCarText: {
    color: '#00BFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  serviceCard: {
    backgroundColor: '#071226',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'transparent',
    position: 'relative',
    shadowColor: '#32F1FF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  selectedServiceCard: {
    borderColor: '#00BFFF',
    backgroundColor: '#071b2a',
  },
  popularServiceCard: {
    borderColor: '#00BFFF',
  },
  popularBadge: {
    position: 'absolute',
    top: -10,
    right: 15,
    backgroundColor: '#00BFFF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    shadowColor: '#32F1FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  popularBadgeText: {
    color: '#0A0F1F',
    fontSize: 10,
    fontWeight: 'bold',
  },
  serviceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  serviceIconLeft: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#0F1724',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0,191,255,0.06)',
  },
  iconFallback: {
    width: 18,
    height: 18,
    borderRadius: 6,
    backgroundColor: '#32F1FF',
  },
  serviceName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  serviceDuration: {
    fontSize: 14,
    color: '#C4C4C4',
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  originalPrice: {
    fontSize: 14,
    color: '#C4C4C4',
    textDecorationLine: 'line-through',
    marginBottom: 2,
  },
  servicePrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#5EBEFF',
  },
  serviceFeatures: {
    marginBottom: 5,
  },
  serviceFeature: {
    fontSize: 14,
    color: '#C4C4C4',
    marginBottom: 2,
  },
  selectedIndicator: {
    marginTop: 5,
    paddingTop: 5,
    borderTopWidth: 1,
    borderTopColor: '#00BFFF',
  },
  selectedIndicatorText: {
    color: '#00BFFF',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
    backgroundColor: '#071226',
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#00BFFF',
  },
  calendarDayHeader: {
    fontWeight: 'bold',
    color: '#C4C4C4',
    fontSize: 12,
  },
  datesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  dateCard: {
    width: '14%',
    alignItems: 'center',
    padding: 8,
    marginBottom: 5,
    borderRadius: 8,
    backgroundColor: '#071226',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  selectedDateCard: {
    backgroundColor: '#00BFFF',
    borderColor: '#00BFFF',
  },
  dateNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#C4C4C4',
  },
  selectedDateNumber: {
    color: '#0A0F1F',
  },
  dateDay: {
    fontSize: 10,
    color: '#C4C4C4',
    marginTop: 2,
  },
  selectedDateDay: {
    color: '#0A0F1F',
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  timeSlot: {
    width: '30%',
    backgroundColor: '#071226',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  selectedTimeSlot: {
    borderColor: '#00BFFF',
    backgroundColor: '#071b2a',
  },
  timeText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#C4C4C4',
  },
  selectedTimeText: {
    color: '#5EBEFF',
  },
  // Car Selection Styles
  selectCarCard: {
    backgroundColor: '#071226',
    padding: 25,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#00BFFF',
    borderStyle: 'dashed',
    alignItems: 'center',
  },
  selectCarContent: {
    alignItems: 'center',
  },
  selectCarText: {
    fontSize: 18,
    color: '#00BFFF',
    fontWeight: 'bold',
    marginTop: 8,
  },
  selectCarSubtext: {
    fontSize: 14,
    color: '#C4C4C4',
    marginTop: 4,
  },
  // Modal Styles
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
    maxHeight: '80%',
    shadowColor: '#32F1FF',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 10,
  },
  modalHeader: {
    alignItems: 'center',
    marginBottom: 20,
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
  carsList: {
    maxHeight: 300,
    marginBottom: 20,
  },
  carOption: {
    backgroundColor: '#071226',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  selectedCarOption: {
    borderColor: '#00BFFF',
    backgroundColor: '#071b2a',
  },
  carOptionInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  carOptionName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  carOptionDetails: {
    fontSize: 14,
    color: '#C4C4C4',
    marginTop: 2,
  },
  modalButtons: {
    gap: 10,
  },
  addCarButton: {
    flexDirection: 'row',
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#00BFFF',
    borderStyle: 'dashed',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addCarButtonText: {
    color: '#00BFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  closeButton: {
    backgroundColor: '#007BFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  // Confirm Booking Styles
  confirmSection: {
    backgroundColor: '#071226',
    padding: 20,
    borderRadius: 12,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#00BFFF',
    shadowColor: '#32F1FF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  confirmTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  bookingSummary: {
    marginBottom: 20,
  },
  summaryText: {
    fontSize: 16,
    marginBottom: 8,
    color: '#C4C4C4',
  },
  totalPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#5EBEFF',
    marginTop: 10,
  },
  discountNote: {
    fontSize: 14,
    color: '#34a853',
    fontWeight: '600',
    marginTop: 5,
    textAlign: 'center',
  },
  confirmButton: {
    backgroundColor: '#007BFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#00EFFF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.16,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: 'rgba(0,191,255,0.12)',
  },
  confirmButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Modal, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

const featureIconMap = {
  premium: 'car',
  fast: 'flash',
  rewards: 'trophy',
};

const serviceIconMap = {
  basic: 'water',
  premium: 'shield',
  ultimate: 'star-four-points',
};

export default function HomeScreen() {
  const navigation = useNavigation();
  const [showSpecialOffer, setShowSpecialOffer] = useState(false);
  const [offerClaimed, setOfferClaimed] = useState(false);

  // Service prices
  const regularPrices = {
    'Basic Wash': 'R99',
    'Premium Drip': 'R249',
    'Ultimate Shine': 'R399'
  };

  const discountedPrices = {
    'Basic Wash': 'R99',
    'Premium Drip': 'R199', // 20% discount from R249
    'Ultimate Shine': 'R399'
  };

  const services = [
    {
      id: '1',
      name: 'Basic Wash',
      duration: '15 min',
      features: ['Exterior wash', 'Wheel clean', 'Quick dry'],
      popular: false
    },
    {
      id: '2',
      name: 'Premium Drip',
      duration: '30 min',
      features: ['Full exterior', 'Interior vacuum', 'Dashboard clean', 'Tire shine', 'Wax coating'],
      popular: true
    },
    {
      id: '3',
      name: 'Ultimate Shine',
      duration: '45 min',
      features: ['Premium wash', 'Deep interior', 'Engine clean', 'Polish & wax', 'Leather treatment'],
      popular: false
    }
  ];

  const handleClaimOffer = () => {
    setShowSpecialOffer(true);
  };

  const handleConfirmOffer = () => {
    setOfferClaimed(true);
    setShowSpecialOffer(false);
    alert('🎉 Weekend Special Applied!\nYou will get 20% off Premium Drip and double points on your next booking!');
  };

  const handleBookWithOffer = () => {
    setShowSpecialOffer(false);
    navigation.navigate('Book', { 
      serviceName: 'Premium Drip',
      hasSpecialOffer: true,
      discountedPrice: 'R199'
    });
  };

  const handleBookService = (serviceName) => {
    if (offerClaimed && serviceName === 'Premium Drip') {
      navigation.navigate('Book', { 
        serviceName: serviceName,
        hasSpecialOffer: true,
        discountedPrice: 'R199'
      });
    } else {
      navigation.navigate('Book', { 
        serviceName: serviceName,
        hasSpecialOffer: false
      });
    }
  };

  const getServicePrice = (serviceName) => {
    if (offerClaimed && serviceName === 'Premium Drip') {
      return discountedPrices[serviceName];
    }
    return regularPrices[serviceName];
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scrollView}>
        {/* Header with Full Height Banner Image */}
        <View style={styles.header}>
          {/* Full Height Banner Image */}
          <View style={styles.bannerContainer}>
            <Image 
              source={require('../../assets/images/drip4masemola.png')}
              style={styles.bannerImage}
              resizeMode="contain"
            />
          </View>
          
          {/* Original Logo and Title - REMOVED SUBTITLE */}
          <View style={styles.logoContainer}>
            <Image 
              source={{ uri: 'https://your-image-url-here.com/from-drip-to-dust-logo.png' }}
              style={styles.logoImage}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.title}>Drip4Masemola</Text>
        </View>

        {/* Promo Banner */}
        <View style={styles.promoBanner}>
          <Text style={styles.promoTitle}>Weekend Special</Text>
          <Text style={styles.promoText}>Get 20% off Premium Drip this weekend only!</Text>
          <Text style={styles.promoText}>Plus earn double drip points.</Text>
          <TouchableOpacity 
            style={[
              styles.claimButton,
              offerClaimed && styles.claimedButton
            ]} 
            onPress={handleClaimOffer}
            disabled={offerClaimed}
          >
            <Text style={styles.claimButtonText}>
              {offerClaimed ? 'Offer Claimed! 🎉' : 'Claim Offer'}
            </Text>
          </TouchableOpacity>
          {offerClaimed && (
            <TouchableOpacity 
              style={styles.bookNowButton}
              onPress={() => handleBookService('Premium Drip')}
            >
              <Text style={styles.bookNowButtonText}>Book Premium Drip Now</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Features */}
        <View style={styles.featuresContainer}>
          <Text style={styles.sectionTitle}>Why Choose Us</Text>
          <View style={styles.featuresRow}>
            <View style={styles.featureCard}>
              <MaterialCommunityIcons
                name={featureIconMap.premium}
                size={28}
                color="#32F1FF"
                style={{ marginBottom: 8 }}
              />
              <Text style={styles.featureTitle}>Premium Care</Text>
            </View>
            <View style={styles.featureCard}>
              <MaterialCommunityIcons
                name={featureIconMap.fast}
                size={28}
                color="#32F1FF"
                style={{ marginBottom: 8 }}
              />
              <Text style={styles.featureTitle}>Fast Service</Text>
            </View>
            <View style={styles.featureCard}>
              <MaterialCommunityIcons
                name={featureIconMap.rewards}
                size={28}
                color="#32F1FF"
                style={{ marginBottom: 8 }}
              />
              <Text style={styles.featureTitle}>Rewards</Text>
            </View>
          </View>
        </View>

        {/* Services */}
        <View style={styles.servicesContainer}>
          <Text style={styles.sectionTitle}>Our Services</Text>

          {services.map((service) => (
            <TouchableOpacity
              key={service.id}
              style={[
                styles.serviceCard,
                service.popular && styles.popularCard
              ]}
              onPress={() => handleBookService(service.name)}
            >
              {service.popular && (
                <View style={styles.popularBadge}>
                  <Text style={styles.popularBadgeText}>POPULAR</Text>
                </View>
              )}
              <View style={styles.serviceHeader}>
                <View style={styles.serviceIconLeft}>
                  {MaterialCommunityIcons ? (
                    <MaterialCommunityIcons name={serviceIconMap[service.name.toLowerCase().split(' ')[0]]} size={18} color="#32F1FF" />
                  ) : (
                    <View style={styles.iconFallback} />
                  )}
                </View>

                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={styles.serviceName}>{service.name}</Text>
                  {offerClaimed && service.name === 'Premium Drip' && (
                    <View style={styles.discountBadge}>
                      <Text style={styles.discountText}>20% OFF</Text>
                    </View>
                  )}
                </View>
                <View style={styles.priceContainer}>
                  {offerClaimed && service.name === 'Premium Drip' && (
                    <Text style={styles.originalPrice}>{regularPrices[service.name]}</Text>
                  )}
                  <Text style={styles.servicePrice}>
                    {getServicePrice(service.name)}
                  </Text>
                </View>
              </View>
              <Text style={styles.serviceTime}>{service.duration} service</Text>
              <View style={styles.serviceFeatures}>
                {service.features.map((feature, index) => (
                  <Text key={index} style={styles.serviceFeature}>• {feature}</Text>
                ))}
              </View>
              <TouchableOpacity
                style={[
                  styles.bookButton,
                  service.popular && styles.popularButton,
                  offerClaimed && service.name === 'Premium Drip' && styles.discountButton
                ]}
                onPress={() => handleBookService(service.name)}
              >
                <Text style={[
                  styles.bookButtonText,
                  service.popular && styles.popularButtonText,
                  offerClaimed && service.name === 'Premium Drip' && styles.discountButtonText
                ]}>
                  {offerClaimed && service.name === 'Premium Drip' ? 'Book with Discount' : 'Book Now'}
                </Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Special Offer Modal */}
      <Modal
        visible={showSpecialOffer}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowSpecialOffer(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <MaterialCommunityIcons name="gift" size={64} color="#00BFFF" />
              <Text style={styles.modalTitle}>Weekend Special! 🎉</Text>
              <Text style={styles.modalSubtitle}>Your exclusive offer</Text>
            </View>

            <View style={styles.offerDetails}>
              <View style={styles.offerItem}>
                <MaterialCommunityIcons name="tag" size={24} color="#32F1FF" />
                <View style={styles.offerText}>
                  <Text style={styles.offerMain}>20% OFF Premium Drip</Text>
                  <Text style={styles.offerSub}>Save R50 on your next wash</Text>
                </View>
              </View>

              <View style={styles.offerItem}>
                <MaterialCommunityIcons name="star" size={24} color="#32F1FF" />
                <View style={styles.offerText}>
                  <Text style={styles.offerMain}>Double Drip Points</Text>
                  <Text style={styles.offerSub}>Earn 2x rewards points</Text>
                </View>
              </View>

              <View style={styles.offerItem}>
                <MaterialCommunityIcons name="clock" size={24} color="#32F1FF" />
                <View style={styles.offerText}>
                  <Text style={styles.offerMain}>This Weekend Only</Text>
                  <Text style={styles.offerSub}>Offer expires Sunday night</Text>
                </View>
              </View>
            </View>

            <View style={styles.priceComparison}>
              <Text style={styles.comparisonTitle}>Premium Drip</Text>
              <View style={styles.priceRow}>
                <Text style={styles.oldPrice}>R249</Text>
                <Text style={styles.newPrice}>R199</Text>
              </View>
              <Text style={styles.youSave}>You save R50! 💰</Text>
            </View>

            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={styles.claimNowButton}
                onPress={handleConfirmOffer}
              >
                <MaterialCommunityIcons name="gift" size={20} color="#FFFFFF" />
                <Text style={styles.claimNowText}>Claim Offer Now</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.bookNowModalButton}
                onPress={handleBookWithOffer}
              >
                <MaterialCommunityIcons name="car-wash" size={20} color="#00BFFF" />
                <Text style={styles.bookNowModalText}>Book with Discount</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={() => setShowSpecialOffer(false)}
              >
                <Text style={styles.cancelButtonText}>Maybe Later</Text>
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
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#00BFFF',
  },
  bannerContainer: {
    width: '100%',
    height: 180, // Reduced height slightly
    marginBottom: -30, // Reduced gap from 15 to 10
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  logoContainer: {
    marginBottom: -15, // Reduced gap from 15 to 10
    alignItems: 'center',
  },
  logoImage: {
    width: 120,
    height: 60,
    marginBottom: 0, // Reduced gap from 10 to 8
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    // Removed marginBottom since subtitle is removed
  },
  // Removed subtitle style completely
  promoBanner: {
    backgroundColor: '#3A2A6A',
    margin: 15,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#5B2FBE',
    shadowColor: '#6B3CF9',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 6,
  },
  promoTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#F6E7FF',
    marginBottom: 10,
  },
  promoText: {
    fontSize: 14,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 5,
  },
  claimButton: {
    backgroundColor: '#000000',
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 20,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#C28CFF',
    shadowColor: '#6B3CF9',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 3,
  },
  claimedButton: {
    backgroundColor: '#34a853',
    borderColor: '#34a853',
  },
  claimButtonText: {
    color: '#C28CFF',
    fontWeight: 'bold',
  },
  bookNowButton: {
    backgroundColor: '#00BFFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginTop: 10,
    shadowColor: '#32F1FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.16,
    shadowRadius: 8,
    elevation: 3,
  },
  bookNowButtonText: {
    color: '#0A0F1F',
    fontWeight: 'bold',
    fontSize: 14,
  },
  featuresContainer: {
    padding: 15,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#FFFFFF',
  },
  featuresRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  featureCard: {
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
  featureTitle: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
    color: '#FFFFFF',
  },
  servicesContainer: {
    padding: 15,
  },
  serviceCard: {
    backgroundColor: '#071226',
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#00BFFF',
    shadowColor: '#32F1FF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.09,
    shadowRadius: 10,
    elevation: 4,
    position: 'relative',
  },
  popularCard: {
  },
  popularBadge: {
    position: 'absolute',
    top: -10,
    right: 20,
    backgroundColor: '#00BFFF',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    shadowColor: '#32F1FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  popularBadgeText: {
    color: '#0A0F1F',
    fontSize: 12,
    fontWeight: 'bold',
  },
  discountBadge: {
    backgroundColor: '#34a853',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  discountText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  serviceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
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
  priceContainer: {
    alignItems: 'flex-end',
  },
  originalPrice: {
    fontSize: 14,
    color: '#FFFFFF',
    textDecorationLine: 'line-through',
    marginBottom: 2,
  },
  servicePrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#5EBEFF',
  },
  serviceTime: {
    fontSize: 14,
    color: '#FFFFFF',
    marginBottom: 10,
  },
  serviceFeatures: {
    marginBottom: 15,
  },
  serviceFeature: {
    fontSize: 14,
    color: '#FFFFFF',
    marginBottom: 3,
  },
  bookButton: {
    backgroundColor: '#007BFF',
    padding: 12,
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
  popularButton: {
    backgroundColor: '#00EFFF',
  },
  discountButton: {
    backgroundColor: '#34a853',
  },
  bookButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  popularButtonText: {
    color: '#0A0F1F',
  },
  discountButtonText: {
    color: '#FFFFFF',
  },
  // Modal Styles
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#071226',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#00BFFF',
    padding: 25,
    shadowColor: '#32F1FF',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
    alignItems: 'center',
  },
  modalHeader: {
    alignItems: 'center',
    marginBottom: 25,
  },
  modalTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 10,
    marginBottom: 5,
    textAlign: 'center',
  },
  modalSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  offerDetails: {
    width: '100%',
    marginBottom: 20,
  },
  offerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F1724',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#00BFFF',
  },
  offerText: {
    flex: 1,
    marginLeft: 12,
  },
  offerMain: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  offerSub: {
    fontSize: 12,
    color: '#FFFFFF',
  },
  priceComparison: {
    backgroundColor: '#0F1724',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#00BFFF',
    alignItems: 'center',
    marginBottom: 20,
    width: '100%',
  },
  comparisonTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  oldPrice: {
    fontSize: 20,
    color: '#FFFFFF',
    textDecorationLine: 'line-through',
    marginRight: 10,
  },
  newPrice: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#5EBEFF',
  },
  youSave: {
    fontSize: 14,
    color: '#34a853',
    fontWeight: '600',
  },
  modalButtons: {
    width: '100%',
    gap: 10,
  },
  claimNowButton: {
    flexDirection: 'row',
    backgroundColor: '#007BFF',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#00EFFF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  claimNowText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  bookNowModalButton: {
    flexDirection: 'row',
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#00BFFF',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookNowModalText: {
    color: '#00BFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  cancelButton: {
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
});
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  FlatList,
  Dimensions,
  RefreshControl,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  FadeInDown,
  FadeInRight,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { ProductCard } from '@/components/shared/ProductCard';
import { CategoryCard } from '@/components/shared/CategoryCard';
import { SearchBar } from '@/components/shared/SearchBar';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { useStore } from '@/store/useStore';
import { useAuthStore } from '@/store/useAuthStore';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { products, featuredProducts, categories, searchQuery, setSearchQuery } = useStore();
  const { user } = useAuthStore();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setRefreshing(false);
  };

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#9333ea"
            colors={['#9333ea']}
          />
        }
      >
        {/* Header */}
        <LinearGradient
          colors={['#9333ea', '#c026d3', '#7c3aed']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.header, { paddingTop: insets.top + 16 }]}
        >
          <Animated.View entering={FadeInDown.duration(600)} style={styles.headerContent}>
            <View style={styles.headerTop}>
              <View style={styles.userInfo}>
                <Text style={styles.greeting}>{greeting()},</Text>
                <Text style={styles.userName}>{user?.name || 'Guest'}</Text>
              </View>
              <Pressable style={styles.headerActions}>
                <View style={styles.notificationButton}>
                  <Ionicons name="notifications-outline" size={24} color="#ffffff" />
                  <View style={styles.notificationBadge} />
                </View>
                <Avatar source={user?.avatar} name={user?.name} size="md" />
              </Pressable>
            </View>
            <View style={styles.searchContainer}>
              <SearchBar
                value={searchQuery}
                onChangeText={setSearchQuery}
                onSubmit={() => router.push('/(tabs)/search')}
              />
            </View>
          </Animated.View>
        </LinearGradient>

        {/* Hero Banner */}
        <Animated.View entering={FadeInDown.delay(200).duration(600)} style={styles.bannerContainer}>
          <Pressable
            onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
            style={styles.banner}
          >
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=800' }}
              style={styles.bannerImage}
              contentFit="cover"
            />
            <LinearGradient
              colors={['transparent', 'rgba(147,51,234,0.95)']}
              style={styles.bannerOverlay}
            >
              <Badge label="LIMITED TIME" variant="gradient" style={styles.bannerBadge} />
              <Text style={styles.bannerTitle}>Flash Sale</Text>
              <Text style={styles.bannerSubtitle}>Up to 50% off on electronics</Text>
              <View style={styles.bannerButton}>
                <Text style={styles.bannerButtonText}>Shop Now</Text>
                <Ionicons name="arrow-forward" size={18} color="#9333ea" />
              </View>
            </LinearGradient>
          </Pressable>
        </Animated.View>

        {/* Categories */}
        <Animated.View entering={FadeInDown.delay(300).duration(600)} style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Categories</Text>
            <Pressable style={styles.seeAllButton}>
              <Text style={styles.seeAllText}>See All</Text>
              <Ionicons name="chevron-forward" size={16} color="#9333ea" />
            </Pressable>
          </View>
          <FlatList
            horizontal
            data={categories}
            keyExtractor={(item) => item.id}
            renderItem={({ item, index }) => (
              <CategoryCard category={item} index={index} />
            )}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
          />
        </Animated.View>

        {/* Featured Products */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured</Text>
            <Pressable 
              style={styles.seeAllButton}
              onPress={() => router.push('/(tabs)/search')}
            >
              <Text style={styles.seeAllText}>See All</Text>
              <Ionicons name="chevron-forward" size={16} color="#9333ea" />
            </Pressable>
          </View>
          <View style={styles.productsGrid}>
            {featuredProducts.slice(0, 4).map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </View>
        </View>

        {/* New Arrivals */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleContainer}>
              <Text style={styles.sectionTitle}>New Arrivals</Text>
              <Badge label="HOT" variant="error" size="sm" style={styles.hotBadge} />
            </View>
            <Pressable 
              style={styles.seeAllButton}
              onPress={() => router.push('/(tabs)/search')}
            >
              <Text style={styles.seeAllText}>See All</Text>
              <Ionicons name="chevron-forward" size={16} color="#9333ea" />
            </Pressable>
          </View>
          {products
            .filter(p => p.isNew)
            .slice(0, 3)
            .map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                variant="horizontal"
              />
            ))}
        </View>

        {/* Promo Cards */}
        <View style={styles.promoSection}>
          <View style={styles.promoRow}>
            <Pressable style={styles.promoCard}>
              <LinearGradient
                colors={['#22d3ee', '#06b6d4']}
                style={styles.promoGradient}
              >
                <Ionicons name="gift-outline" size={28} color="#ffffff" />
                <Text style={styles.promoTitle}>Rewards</Text>
                <Text style={styles.promoSubtitle}>Earn points</Text>
              </LinearGradient>
            </Pressable>
            <Pressable style={styles.promoCard}>
              <LinearGradient
                colors={['#f43f5e', '#ec4899']}
                style={styles.promoGradient}
              >
                <Ionicons name="heart-outline" size={28} color="#ffffff" />
                <Text style={styles.promoTitle}>Wishlist</Text>
                <Text style={styles.promoSubtitle}>Save items</Text>
              </LinearGradient>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingBottom: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerContent: {
    paddingHorizontal: 20,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  userInfo: {},
  greeting: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
    marginTop: 2,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#22d3ee',
    borderWidth: 2,
    borderColor: '#9333ea',
  },
  searchContainer: {
    marginTop: 4,
  },
  bannerContainer: {
    paddingHorizontal: 20,
    marginTop: -20,
  },
  banner: {
    height: 180,
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#9333ea',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 10,
  },
  bannerImage: {
    ...StyleSheet.absoluteFillObject,
  },
  bannerOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 20,
  },
  bannerBadge: {
    marginBottom: 8,
  },
  bannerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 4,
  },
  bannerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 12,
  },
  bannerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignSelf: 'flex-start',
    gap: 6,
  },
  bannerButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#9333ea',
  },
  section: {
    marginTop: 28,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1e293b',
  },
  hotBadge: {
    marginLeft: 4,
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#9333ea',
  },
  categoriesList: {
    paddingRight: 20,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  promoSection: {
    paddingHorizontal: 20,
    marginTop: 28,
    marginBottom: 20,
  },
  promoRow: {
    flexDirection: 'row',
    gap: 12,
  },
  promoCard: {
    flex: 1,
    height: 120,
    borderRadius: 20,
    overflow: 'hidden',
  },
  promoGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  promoTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
    marginTop: 8,
  },
  promoSubtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
});
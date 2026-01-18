import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  FadeInDown,
  SlideOutRight,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { CartItem as CartItemType } from '@/types';
import { useStore } from '@/store/useStore';

interface CartItemProps {
  item: CartItemType;
  index: number;
}

export function CartItem({ item, index }: CartItemProps) {
  const { updateCartQuantity, removeFromCart } = useStore();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handleIncrease = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    updateCartQuantity(item.productId, item.quantity + 1);
  };

  const handleDecrease = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (item.quantity > 1) {
      updateCartQuantity(item.productId, item.quantity - 1);
    }
  };

  const handleRemove = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    removeFromCart(item.productId);
  };

  return (
    <Animated.View
      entering={FadeInDown.delay(index * 100).duration(400)}
      exiting={SlideOutRight.duration(300)}
      style={[styles.container, animatedStyle]}
    >
      <Image
        source={{ uri: item.product.images[0] }}
        style={styles.image}
        contentFit="cover"
        transition={300}
      />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title} numberOfLines={2}>
            {item.product.title}
          </Text>
          <Pressable onPress={handleRemove} style={styles.removeButton}>
            <Ionicons name="trash-outline" size={18} color="#ef4444" />
          </Pressable>
        </View>
        {item.product.brand && (
          <Text style={styles.brand}>{item.product.brand}</Text>
        )}
        <View style={styles.footer}>
          <Text style={styles.price}>
            ${(item.price * item.quantity).toFixed(2)}
          </Text>
          <View style={styles.quantityContainer}>
            <Pressable
              onPress={handleDecrease}
              style={[styles.quantityButton, item.quantity === 1 && styles.quantityButtonDisabled]}
            >
              <Ionicons
                name="remove"
                size={16}
                color={item.quantity === 1 ? '#cbd5e1' : '#9333ea'}
              />
            </Pressable>
            <Text style={styles.quantity}>{item.quantity}</Text>
            <Pressable onPress={handleIncrease} style={styles.quantityButton}>
              <Ionicons name="add" size={16} color="#9333ea" />
            </Pressable>
          </View>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 14,
  },
  content: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  title: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
    lineHeight: 20,
    marginRight: 8,
  },
  removeButton: {
    padding: 4,
  },
  brand: {
    fontSize: 12,
    color: '#9333ea',
    fontWeight: '500',
    marginTop: 2,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e293b',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    borderRadius: 10,
    padding: 4,
  },
  quantityButton: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: '#fae8ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButtonDisabled: {
    backgroundColor: '#f1f5f9',
  },
  quantity: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginHorizontal: 16,
  },
});
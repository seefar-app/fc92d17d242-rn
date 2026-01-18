import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { CartItem } from '@/components/shared/CartItem';
import { Button } from '@/components/ui/Button';
import { useStore } from '@/store/useStore';

export default function CartScreen() {
  const insets = useSafeAreaInsets();
  const { cart, getCartTotal, clearCart } = useStore();
  const subtotal = getCartTotal();
  const shipping = subtotal > 100 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleCheckout = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push('/checkout');
  };

  const handleClearCart = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    clearCart();
  };

  if (cart.length === 0) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <View style={styles.header}>
          <Text style={styles.title}>Cart</Text>
        </View>
        <View style={styles.emptyState}>
          <View style={styles.emptyIconContainer}>
            <LinearGradient
              colors={['#fae8ff', '#f5d0fe']}
              style={styles.emptyIconGradient}
            >
              <Ionicons name="bag-outline" size={56} color="#9333ea" />
            </LinearGradient>
          </View>
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySubtitle}>
            Looks like you haven't added anything to your cart yet
          </Text>
          <Button
            title="Start Shopping"
            onPress={() => router.push('/(tabs)')}
            icon="arrow-forward"
            iconPosition="right"
            style={styles.emptyButton}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <Animated.View entering={FadeInDown.duration(500)} style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.title}>Cart</Text>
          <Pressable onPress={handleClearCart} style={styles.clearButton}>
            <Text style={styles.clearButtonText}>Clear All</Text>
          </Pressable>
        </View>
        <Text style={styles.itemCount}>{cart.length} items</Text>
      </Animated.View>

      {/* Cart Items */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {cart.map((item, index) => (
          <CartItem key={item.id} item={item} index={index} />
        ))}

        {/* Promo Code */}
        <Animated.View
          entering={FadeInUp.delay(300).duration(500)}
          style={styles.promoContainer}
        >
          <View style={styles.promoInput}>
            <Ionicons name="ticket-outline" size={20} color="#9333ea" />
            <Text style={styles.promoPlaceholder}>Enter promo code</Text>
          </View>
          <Pressable style={styles.promoApply}>
            <Text style={styles.promoApplyText}>Apply</Text>
          </Pressable>
        </Animated.View>

        {/* Order Summary */}
        <Animated.View
          entering={FadeInUp.delay(400).duration(500)}
          style={styles.summaryContainer}
        >
          <Text style={styles.summaryTitle}>Order Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>${subtotal.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Shipping</Text>
            <Text style={[styles.summaryValue, shipping === 0 && styles.freeShipping]}>
              {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Tax</Text>
            <Text style={styles.summaryValue}>${tax.toFixed(2)}</Text>
          </View>
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
          </View>
          {shipping > 0 && (
            <View style={styles.freeShippingHint}>
              <Ionicons name="information-circle-outline" size={16} color="#9333ea" />
              <Text style={styles.freeShippingHintText}>
                Add ${(100 - subtotal).toFixed(2)} more for free shipping
              </Text>
            </View>
          )}
        </Animated.View>
      </ScrollView>

      {/* Checkout Button */}
      <Animated.View
        entering={FadeInUp.delay(500).duration(500)}
        style={[styles.checkoutContainer, { paddingBottom: insets.bottom + 100 }]}
      >
        <LinearGradient
          colors={['transparent', '#f8fafc']}
          style={styles.checkoutGradient}
        >
          <View style={styles.checkoutContent}>
            <View style={styles.checkoutInfo}>
              <Text style={styles.checkoutTotalLabel}>Total</Text>
              <Text style={styles.checkoutTotal}>${total.toFixed(2)}</Text>
            </View>
            <Button
              title="Checkout"
              onPress={handleCheckout}
              icon="arrow-forward"
              iconPosition="right"
              style={styles.checkoutButton}
            />
          </View>
        </LinearGradient>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 16,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1e293b',
  },
  clearButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: '#fee2e2',
  },
  clearButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ef4444',
  },
  itemCount: {
    fontSize: 16,
    color: '#64748b',
    marginTop: 4,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 200,
  },
  promoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    gap: 12,
  },
  promoInput: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  promoPlaceholder: {
    flex: 1,
    fontSize: 15,
    color: '#94a3b8',
  },
  promoApply: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 14,
    backgroundColor: '#fae8ff',
  },
  promoApplyText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#9333ea',
  },
  summaryContainer: {
    marginTop: 24,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 15,
    color: '#64748b',
  },
  summaryValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1e293b',
  },
  freeShipping: {
    color: '#10b981',
  },
  totalRow: {
    marginTop: 12,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e293b',
  },
  totalValue: {
    fontSize: 24,
    fontWeight: '800',
    color: '#9333ea',
  },
  freeShippingHint: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 6,
  },
  freeShippingHintText: {
    fontSize: 13,
    color: '#9333ea',
  },
  checkoutContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  checkoutGradient: {
    paddingTop: 20,
  },
  checkoutContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    gap: 16,
  },
  checkoutInfo: {},
  checkoutTotalLabel: {
    fontSize: 14,
    color: '#64748b',
  },
  checkoutTotal: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1e293b',
  },
  checkoutButton: {
    flex: 1,
    maxWidth: 200,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  emptyIconContainer: {
    marginBottom: 24,
  },
  emptyIconGradient: {
    width: 120,
    height: 120,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
  },
  emptyButton: {
    paddingHorizontal: 32,
  },
});
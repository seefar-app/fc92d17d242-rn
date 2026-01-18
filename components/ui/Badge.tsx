import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface BadgeProps {
  label: string;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'gradient';
  size?: 'sm' | 'md';
  style?: ViewStyle;
}

export function Badge({
  label,
  variant = 'default',
  size = 'sm',
  style,
}: BadgeProps) {
  const variantStyles = {
    default: { bg: '#f1f5f9', text: '#64748b' },
    success: { bg: '#d1fae5', text: '#059669' },
    warning: { bg: '#fef3c7', text: '#d97706' },
    error: { bg: '#fee2e2', text: '#dc2626' },
    info: { bg: '#dbeafe', text: '#2563eb' },
    gradient: { bg: 'transparent', text: '#ffffff' },
  };

  const sizeStyles = {
    sm: { paddingVertical: 4, paddingHorizontal: 10, fontSize: 11 },
    md: { paddingVertical: 6, paddingHorizontal: 14, fontSize: 13 },
  };

  const currentVariant = variantStyles[variant];
  const currentSize = sizeStyles[size];

  if (variant === 'gradient') {
    return (
      <LinearGradient
        colors={['#9333ea', '#c026d3']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[
          styles.badge,
          {
            paddingVertical: currentSize.paddingVertical,
            paddingHorizontal: currentSize.paddingHorizontal,
          },
          style,
        ]}
      >
        <Text
          style={[
            styles.text,
            { fontSize: currentSize.fontSize, color: currentVariant.text },
          ]}
        >
          {label}
        </Text>
      </LinearGradient>
    );
  }

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: currentVariant.bg,
          paddingVertical: currentSize.paddingVertical,
          paddingHorizontal: currentSize.paddingHorizontal,
        },
        style,
      ]}
    >
      <Text
        style={[
          styles.text,
          { fontSize: currentSize.fontSize, color: currentVariant.text },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: 100,
    alignSelf: 'flex-start',
  },
  text: {
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});
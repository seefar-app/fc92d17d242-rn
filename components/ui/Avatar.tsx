import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';

interface AvatarProps {
  source?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showStatus?: boolean;
  status?: 'online' | 'offline' | 'busy';
  style?: ViewStyle;
}

export function Avatar({
  source,
  name,
  size = 'md',
  showStatus = false,
  status = 'online',
  style,
}: AvatarProps) {
  const sizes = {
    sm: { container: 32, text: 12, status: 8 },
    md: { container: 48, text: 16, status: 12 },
    lg: { container: 64, text: 20, status: 16 },
    xl: { container: 96, text: 32, status: 20 },
  };

  const currentSize = sizes[size];

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const statusColors = {
    online: '#10b981',
    offline: '#6b7280',
    busy: '#ef4444',
  };

  return (
    <View
      style={[
        styles.container,
        { width: currentSize.container, height: currentSize.container },
        style,
      ]}
    >
      {source ? (
        <Image
          source={{ uri: source }}
          style={[
            styles.image,
            { width: currentSize.container, height: currentSize.container },
          ]}
          contentFit="cover"
          transition={300}
        />
      ) : (
        <LinearGradient
          colors={['#9333ea', '#c026d3']}
          style={[
            styles.fallback,
            { width: currentSize.container, height: currentSize.container },
          ]}
        >
          <Text style={[styles.initials, { fontSize: currentSize.text }]}>
            {name ? getInitials(name) : '?'}
          </Text>
        </LinearGradient>
      )}
      {showStatus && (
        <View
          style={[
            styles.statusIndicator,
            {
              width: currentSize.status,
              height: currentSize.status,
              backgroundColor: statusColors[status],
              borderWidth: currentSize.status / 4,
            },
          ]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  image: {
    borderRadius: 100,
  },
  fallback: {
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    color: '#ffffff',
    fontWeight: '700',
  },
  statusIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    borderRadius: 100,
    borderColor: '#ffffff',
  },
});
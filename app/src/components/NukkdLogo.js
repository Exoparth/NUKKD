import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

export default function NukkdLogo({
  size = 'md',
  layout = 'horizontal',
  theme = 'dark-green',
  style,
}) {
  // Color presets
  const colors = {
    'dark-green': {
      primary: '#121212',
      secondary: '#4A5D4E',
      text: '#121212',
      tagline: '#4A5D4E',
    },
    'light-green': {
      primary: '#FDFCFB',
      secondary: '#4A5D4E',
      text: '#FDFCFB',
      tagline: '#4A5D4E',
    },
    white: {
      primary: '#FFFFFF',
      secondary: 'rgba(255, 255, 255, 0.7)',
      text: '#FFFFFF',
      tagline: 'rgba(255, 255, 255, 0.8)',
    },
  };

  const activeColors = colors[theme] || colors['dark-green'];

  // Size dimensions
  const dimensions = {
    sm: { iconSize: 32, fontSize: 24, taglineSize: 7, spacing: 8 },
    md: { iconSize: 48, fontSize: 36, taglineSize: 10, spacing: 12 },
    lg: { iconSize: 72, fontSize: 54, taglineSize: 14, spacing: 16 },
    xl: { iconSize: 96, fontSize: 72, taglineSize: 18, spacing: 20 },
  };

  const currentSize = dimensions[size] || dimensions['md'];

  const isVertical = layout === 'vertical';

  return (
    <View style={[
      styles.container,
      isVertical ? styles.vertical : styles.horizontal,
      style
    ]}>
      {/* Svg Icon */}
      <Svg
        width={currentSize.iconSize}
        height={currentSize.iconSize}
        viewBox="0 0 120 120"
        fill="none"
      >
        {/* Left Human Figure */}
        <Circle cx="36" cy="36" r="14" fill={activeColors.primary} />
        <Path
          d="M36 60C36 78 50 92 68 92C78 92 84 88 88 84C80 84 74 78 74 68C74 58 64 52 52 52H44C39.5 52 36 55.5 36 60Z"
          fill={activeColors.primary}
        />

        {/* Right Human Figure */}
        <Circle cx="84" cy="36" r="14" fill={activeColors.secondary} />
        <Path
          d="M84 60C84 78 70 92 52 92C44 92 38 89 34 85C42 84 48 78 48 68C48 58 58 52 70 52H76C80.5 52 84 55.5 84 60Z"
          fill={activeColors.secondary}
          opacity="0.9"
        />

        {/* intersection curve */}
        <Path
          d="M51 92C51.3 92 51.7 92 52 92C52.3 92 52.7 92 53 92C52.7 91.8 52.3 91.5 52 91C51.7 91.5 51.3 91.8 51 92Z"
          fill={activeColors.primary}
        />
      </Svg>

      {layout !== 'icon-only' && (
        <View style={isVertical ? styles.textContainerVertical : { marginLeft: currentSize.spacing }}>
          <Text style={[
            styles.brandName,
            {
              color: activeColors.text,
              fontSize: currentSize.fontSize,
              textAlign: isVertical ? 'center' : 'left',
            }
          ]}>
            nukkd
          </Text>
          <Text style={[
            styles.tagline,
            {
              color: activeColors.tagline,
              fontSize: currentSize.taglineSize,
              textAlign: isVertical ? 'center' : 'left',
            }
          ]}>
            YOUR AREA YOUR PEOPLE
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  horizontal: {
    flexDirection: 'row',
  },
  vertical: {
    flexDirection: 'column',
  },
  textContainerVertical: {
    marginTop: 10,
    alignItems: 'center',
  },
  brandName: {
    fontFamily: 'Georgia',
    fontStyle: 'italic',
    fontWeight: 'bold',
  },
  tagline: {
    fontFamily: 'System',
    fontWeight: '700',
    letterSpacing: 2.2,
    marginTop: 4,
  },
});

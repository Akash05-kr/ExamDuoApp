import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Tabs } from 'expo-router';
import { House, SquareText, Trophy, User, Users } from 'lucide-react-native';
import { COLORS, FONTS } from '@/constants/theme';

type BottomTabBarProps = Parameters<
  NonNullable<React.ComponentProps<typeof Tabs>['tabBar']>
>[0];

const TAB_CONFIG: Record<
  string,
  {
    label: string;
    Icon: typeof House;
  }
> = {
  index: { label: 'Home', Icon: House },
  'my-courses': { label: 'My Courses', Icon: SquareText },
  scoreboard: { label: 'Scoreboard', Icon: Trophy },
  community: { label: 'Community', Icon: Users },
  profile: { label: 'Profile', Icon: User },
};

export function CustomTabBar({
  state,
  emitter,
  navigateToTab,
  insets,
}: BottomTabBarProps) {
  const bottomOffset = Math.max(insets.bottom, 10);

  return (
    <View style={[styles.wrapper, { paddingBottom: bottomOffset }]} pointerEvents="box-none">
      <View style={styles.bar}>
        {state.routes.map((route, index) => {
          const config = TAB_CONFIG[route.name];
          if (!config) {
            return null;
          }

          const isFocused = state.index === index;
          const color = isFocused ? '#0082C8' : '#737984';
          const { Icon, label } = config;

          const onPress = () => {
            const event = emitter.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigateToTab(route.key);
            }
          };

          return (
            <Pressable
              key={route.key}
              accessibilityRole="tab"
              accessibilityState={{ selected: isFocused }}
              accessibilityLabel={label}
              onPress={onPress}
              style={styles.tabItem}
            >
              <View style={[styles.iconBox, isFocused && styles.iconBoxActive]}>
                <Icon size={20} color={color} strokeWidth={1.9} />
              </View>
              <Text
                style={[styles.label, isFocused && styles.labelActive]}
                numberOfLines={1}
              >
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 10,
    paddingTop: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E4E7EC',
    paddingHorizontal: 6,
    paddingVertical: 7,
    elevation: 4,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBox: {
    width: 48,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 3,
  },
  iconBoxActive: {
    backgroundColor: '#DCF1FC',
  },
  label: {
    fontFamily: FONTS.interMedium,
    fontSize: 11,
    color: '#737984',
    lineHeight: 14,
  },
  labelActive: {
    fontFamily: FONTS.interBold,
    color: '#0082C8',
  },
});

import React, { useCallback, useRef, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Bell, ChevronDown, Search, ShoppingCart } from 'lucide-react-native';
import { CourseCard } from '@/components/CourseCard';
import {
  COURSE_CATEGORIES,
  RANKERS,
  RECOMMENDED_COURSES,
  SELECTION_YEARS,
} from '@/data/courses';
import { COLORS, FONTS, RADII } from '@/constants/theme';

const avatarImage = require('../../../assets/images/avatar-harsh.png');
const heroStudentImage = require('../../../assets/images/hero-student.png');

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedExamTab, setSelectedExamTab] = useState<'JEE Main' | 'JEE Advanced'>('JEE Main');
  const [selectedYear, setSelectedYear] = useState<string>('2026');
  const [searchQuery, setSearchQuery] = useState('');
  const isNavigatingRef = useRef(false);

  useFocusEffect(
    useCallback(() => {
      isNavigatingRef.current = false;
    }, [])
  );

  // Prevent duplicate WebView routes on rapid repeated Enroll taps.
  const handleEnroll = useCallback(() => {
    if (isNavigatingRef.current) {
      return;
    }
    isNavigatingRef.current = true;
    router.navigate('/practice');
  }, []);

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: Math.max(insets.bottom, 10) + 92 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerSection}>
          <View style={styles.topRow}>
            <View style={styles.profileRow}>
              <Image
                source={avatarImage}
                style={styles.avatarImage}
                resizeMode="cover"
                accessibilityIgnoresInvertColors
              />
              <View>
                <Text style={styles.greeting}>Hi, Harsh</Text>
                <View style={styles.targetRow}>
                  <Text style={styles.targetText}>JEE Main • Target 2027</Text>
                  <ChevronDown size={14} color={COLORS.primaryDark} strokeWidth={2.3} />
                </View>
              </View>
            </View>

            <View style={styles.headerActions}>
              <Pressable hitSlop={8} accessibilityLabel="Cart">
                <ShoppingCart size={21} color="#4B5563" strokeWidth={1.8} />
              </Pressable>
              <Pressable hitSlop={8} accessibilityLabel="Notifications">
                <Bell size={21} color="#4B5563" strokeWidth={1.8} />
              </Pressable>
            </View>
          </View>

          <View style={styles.searchBox}>
            <Search size={17} color={COLORS.textMuted} strokeWidth={2} />
            <TextInput
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search courses, test series"
              placeholderTextColor={COLORS.textMuted}
              returnKeyType="search"
            />
          </View>
        </View>

        <View style={styles.heroWrapper}>
          <LinearGradient
            colors={[COLORS.heroGradientStart, COLORS.heroGradientEnd]}
            start={{ x: 0.1, y: 0 }}
            end={{ x: 0.9, y: 1 }}
            style={styles.heroCard}
          >
            <Image
              source={heroStudentImage}
              style={styles.heroStudentImage}
              resizeMode="contain"
              accessibilityIgnoresInvertColors
            />

            <View style={styles.heroContent}>
              <Text style={styles.heroEyebrow}>TEST SERIES  •  Target JEE Main 2027</Text>
              <Text style={styles.heroTitle} numberOfLines={1}>
                UTS-I Ultimate Test Series
              </Text>

              <Text style={styles.heroPrice}>Starting at ₹999</Text>
              <Text style={styles.heroDate}>Starts Nov 1st 2026</Text>

              <Pressable
                onPress={handleEnroll}
                style={({ pressed }) => [styles.heroButton, pressed && styles.pressed]}
                accessibilityRole="button"
                accessibilityLabel="Enroll in UTS-I Ultimate Test Series"
              >
                <Text style={styles.heroButtonText}>Enroll</Text>
              </Pressable>
            </View>
          </LinearGradient>

          <View style={styles.dotsRow}>
            <View style={styles.dotActive} />
            <View style={styles.dotInactive} />
            <View style={styles.dotInactive} />
          </View>
        </View>

        <View style={styles.sectionBlock}>
          <Text style={styles.sectionTitle}>Recommended for you</Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.pillsRow}
          >
            {COURSE_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <Pressable
                  key={category}
                  onPress={() => setSelectedCategory(category)}
                  style={[styles.categoryPill, active && styles.categoryPillActive]}
                >
                  <Text style={[styles.categoryPillText, active && styles.categoryPillTextActive]}>
                    {category}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <View style={styles.courseList}>
            {RECOMMENDED_COURSES.map((course) => (
              <CourseCard key={course.id} course={course} onEnroll={handleEnroll} />
            ))}
          </View>
        </View>

        <View style={styles.sectionBlock}>
          <Text style={styles.sectionTitle}>Our selections</Text>

          <View style={styles.proofCard}>
            <View style={styles.segmentedControl}>
              {(['JEE Main', 'JEE Advanced'] as const).map((tab) => {
                const active = selectedExamTab === tab;
                return (
                  <Pressable
                    key={tab}
                    onPress={() => setSelectedExamTab(tab)}
                    style={[styles.segmentTab, active && styles.segmentTabActive]}
                  >
                    <Text style={[styles.segmentTabText, active && styles.segmentTabTextActive]}>
                      {tab}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <View style={styles.statCenter}>
              <Text style={styles.statNumber}>2004</Text>
              <Text style={styles.statSubtitle}>selections in {selectedYear}</Text>
              <Text style={styles.statCaption}>All ranks under AIR 25,000</Text>
            </View>

            <View style={styles.yearsRow}>
              {SELECTION_YEARS.map((year) => {
                const active = selectedYear === year;
                return (
                  <Pressable
                    key={year}
                    onPress={() => setSelectedYear(year)}
                    style={[styles.yearChip, active && styles.yearChipActive]}
                  >
                    <Text style={[styles.yearChipText, active && styles.yearChipTextActive]}>
                      {year}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.rankersRow}
          >
            {RANKERS.map((ranker) => (
              <View key={ranker.id} style={styles.rankerCard}>
                <Image
                  source={ranker.photo}
                  style={styles.rankerAvatar}
                  resizeMode="cover"
                  accessibilityIgnoresInvertColors
                />

                <View style={styles.rankerInfo}>
                  <Text style={styles.rankerName} numberOfLines={1}>
                    {ranker.name}
                  </Text>
                  <Text style={styles.rankerExam} numberOfLines={1}>
                    {ranker.exam}
                  </Text>
                </View>

                <View style={styles.rankBadge}>
                  <Text style={styles.rankBadgeText}>{ranker.rank}</Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 10,
  },
  headerSection: {
    paddingHorizontal: 12,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatarImage: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  greeting: {
    fontFamily: FONTS.nunitoExtraBold,
    fontSize: 16.5,
    color: COLORS.textPrimary,
    lineHeight: 21,
  },
  targetRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 1,
  },
  targetText: {
    fontFamily: FONTS.nunitoBold,
    fontSize: 13.5,
    color: COLORS.primaryDark,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  searchBox: {
    marginTop: 12,
    height: 44,
    borderRadius: RADII.md,
    backgroundColor: '#F7F8FA',
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  searchInput: {
    flex: 1,
    fontFamily: FONTS.interRegular,
    fontSize: 14,
    color: COLORS.textPrimary,
    paddingVertical: 0,
  },
  heroWrapper: {
    marginTop: 14,
    paddingHorizontal: 12,
  },
  heroCard: {
    borderRadius: RADII.lg,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 16,
    minHeight: 184,
    overflow: 'hidden',
    position: 'relative',
  },
  heroStudentImage: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 152,
    height: 148,
    zIndex: 1,
  },
  heroContent: {
    zIndex: 2,
  },
  heroEyebrow: {
    fontFamily: FONTS.interMedium,
    color: 'rgba(255, 255, 255, 0.94)',
    fontSize: 11.5,
  },
  heroTitle: {
    fontFamily: FONTS.nunitoExtraBold,
    color: '#FFFFFF',
    fontSize: 18.5,
    marginTop: 4,
    lineHeight: 24,
  },
  heroPrice: {
    fontFamily: FONTS.nunitoExtraBold,
    color: '#FFFFFF',
    fontSize: 18,
    marginTop: 18,
    lineHeight: 22,
    maxWidth: '62%',
  },
  heroDate: {
    fontFamily: FONTS.interRegular,
    color: 'rgba(255, 255, 255, 0.92)',
    fontSize: 12,
    marginTop: 2,
    maxWidth: '62%',
  },
  heroButton: {
    marginTop: 14,
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: RADII.pill,
    paddingHorizontal: 22,
    paddingVertical: 8,
  },
  heroButtonText: {
    fontFamily: FONTS.nunitoExtraBold,
    color: COLORS.textPrimary,
    fontSize: 14,
  },
  pressed: {
    opacity: 0.85,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    marginTop: 10,
  },
  dotActive: {
    width: 18,
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
  },
  dotInactive: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: COLORS.dotInactive,
  },
  sectionBlock: {
    marginTop: 18,
  },
  sectionTitle: {
    fontFamily: FONTS.nunitoExtraBold,
    fontSize: 17.5,
    color: COLORS.textPrimary,
    paddingHorizontal: 12,
  },
  pillsRow: {
    paddingHorizontal: 12,
    gap: 8,
    marginTop: 12,
  },
  categoryPill: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.md,
    paddingHorizontal: 15,
    paddingVertical: 9,
  },
  categoryPillActive: {
    backgroundColor: COLORS.primaryTint,
    borderColor: COLORS.primaryTintBorder,
  },
  categoryPillText: {
    fontFamily: FONTS.interMedium,
    fontSize: 13.5,
    color: '#4B5563',
  },
  categoryPillTextActive: {
    fontFamily: FONTS.interSemiBold,
    color: '#0082C8',
  },
  courseList: {
    paddingHorizontal: 12,
    gap: 12,
    marginTop: 14,
  },
  proofCard: {
    marginHorizontal: 12,
    marginTop: 12,
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 12,
  },
  segmentedControl: {
    flexDirection: 'row',
    backgroundColor: COLORS.surfaceSegmented,
    borderRadius: 12,
    padding: 4,
  },
  segmentTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 9,
  },
  segmentTabActive: {
    backgroundColor: '#E1F3FC',
  },
  segmentTabText: {
    fontFamily: FONTS.nunitoBold,
    fontSize: 14.5,
    color: '#6B7280',
  },
  segmentTabTextActive: {
    color: '#0082C8',
  },
  statCenter: {
    alignItems: 'center',
    paddingVertical: 18,
  },
  statNumber: {
    fontFamily: FONTS.nunitoExtraBold,
    fontSize: 42,
    color: COLORS.textPrimary,
    lineHeight: 48,
  },
  statSubtitle: {
    fontFamily: FONTS.nunitoBold,
    fontSize: 15,
    color: COLORS.textPrimary,
    marginTop: 2,
  },
  statCaption: {
    fontFamily: FONTS.interRegular,
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  yearsRow: {
    flexDirection: 'row',
    gap: 6,
  },
  yearChip: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  yearChipActive: {
    backgroundColor: COLORS.primaryTint,
    borderColor: COLORS.primaryTintBorder,
  },
  yearChipText: {
    fontFamily: FONTS.interSemiBold,
    fontSize: 12.5,
    color: '#4B5563',
  },
  yearChipTextActive: {
    color: '#0082C8',
    fontFamily: FONTS.interBold,
  },
  rankersRow: {
    paddingHorizontal: 12,
    gap: 10,
    marginTop: 12,
  },
  rankerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 10,
    minWidth: 252,
  },
  rankerAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.surfaceMuted,
  },
  rankerInfo: {
    flex: 1,
    minWidth: 0,
  },
  rankerName: {
    fontFamily: FONTS.nunitoBold,
    fontSize: 14,
    color: COLORS.textPrimary,
  },
  rankerExam: {
    fontFamily: FONTS.interRegular,
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  rankBadge: {
    backgroundColor: '#E1F3FC',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  rankBadgeText: {
    fontFamily: FONTS.interBold,
    fontSize: 11.5,
    color: '#0082C8',
  },
});

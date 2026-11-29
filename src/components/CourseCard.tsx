import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Calendar } from 'lucide-react-native';
import type { CourseItem } from '@/data/courses';
import { COLORS, FONTS, RADII } from '@/constants/theme';

interface CourseCardProps {
  course: CourseItem;
  onEnroll: () => void;
}

export function CourseCard({ course, onEnroll }: CourseCardProps) {
  return (
    <View style={styles.card}>
      <Image
        source={course.thumbnail}
        style={styles.thumbnail}
        resizeMode="cover"
        accessibilityIgnoresInvertColors
      />

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {course.title}
        </Text>

        <View style={styles.dateRow}>
          <Calendar size={13} color={COLORS.textMuted} strokeWidth={1.8} />
          <Text style={styles.dateText}>{course.dateRange}</Text>
        </View>

        <View style={styles.footerRow}>
          <View style={styles.priceGroup}>
            <Text style={styles.price}>{course.price}</Text>
            <Text style={styles.originalPrice}>{course.originalPrice}</Text>
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>{course.discountLabel}</Text>
            </View>
          </View>

          <Pressable
            onPress={onEnroll}
            style={({ pressed }) => [styles.enrollButton, pressed && styles.enrollPressed]}
            accessibilityRole="button"
            accessibilityLabel={`Enroll in ${course.title}`}
          >
            <Text style={styles.enrollText}>Enroll</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 12,
    gap: 12,
  },
  thumbnail: {
    width: 80,
    height: 80,
    borderRadius: 16,
  },
  content: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    fontFamily: FONTS.nunitoBold,
    fontSize: 15,
    color: COLORS.textPrimary,
    lineHeight: 20,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 4,
  },
  dateText: {
    fontFamily: FONTS.interRegular,
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 16,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
    gap: 8,
  },
  priceGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    flexShrink: 1,
    flexWrap: 'wrap',
  },
  price: {
    fontFamily: FONTS.nunitoExtraBold,
    fontSize: 14,
    color: COLORS.textPrimary,
  },
  originalPrice: {
    fontFamily: FONTS.interRegular,
    fontSize: 11.5,
    color: COLORS.textMuted,
    textDecorationLine: 'line-through',
  },
  discountBadge: {
    backgroundColor: COLORS.discountBg,
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2.5,
  },
  discountText: {
    fontFamily: FONTS.interBold,
    fontSize: 10,
    color: COLORS.discountText,
  },
  enrollButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 8,
  },
  enrollPressed: {
    opacity: 0.85,
  },
  enrollText: {
    fontFamily: FONTS.nunitoBold,
    color: '#FFFFFF',
    fontSize: 13.5,
  },
});

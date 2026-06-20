import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  StyleProp,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, fontSize, fontWeight, spacing, shadow } from '../theme/colors';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success';
type Size = 'sm' | 'md' | 'lg';

interface Props {
  title: string;
  onPress?: () => void;
  variant?: Variant;
  size?: Size;
  icon?: keyof typeof Ionicons.glyphMap;
  iconRight?: keyof typeof Ionicons.glyphMap;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

export const Button: React.FC<Props> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  loading,
  disabled,
  fullWidth,
  style,
  textStyle,
}) => {
  const containerStyle: ViewStyle = {
    ...styles.base,
    ...sizeStyles[size],
    ...variantContainer[variant],
    ...(fullWidth ? { alignSelf: 'stretch' } : {}),
    ...(disabled ? { opacity: 0.5 } : {}),
  };

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      disabled={disabled || loading}
      style={[containerStyle, style]}
    >
      {loading ? (
        <ActivityIndicator color={variantTextColor[variant]} />
      ) : (
        <View style={styles.contentRow}>
          {icon && (
            <Ionicons
              name={icon}
              size={size === 'sm' ? 16 : size === 'lg' ? 22 : 18}
              color={variantTextColor[variant]}
              style={{ marginRight: spacing.sm }}
            />
          )}
          <Text style={[styles.text, { color: variantTextColor[variant] }, textStyle]}>
            {title}
          </Text>
          {iconRight && (
            <Ionicons
              name={iconRight}
              size={size === 'sm' ? 16 : size === 'lg' ? 22 : 18}
              color={variantTextColor[variant]}
              style={{ marginLeft: spacing.sm }}
            />
          )}
        </View>
      )}
    </TouchableOpacity>
  );
};

const variantContainer: Record<Variant, ViewStyle> = {
  primary: { backgroundColor: colors.primary, ...shadow.sm },
  secondary: { backgroundColor: colors.secondary, ...shadow.sm },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  ghost: { backgroundColor: 'transparent' },
  danger: { backgroundColor: colors.error, ...shadow.sm },
  success: { backgroundColor: colors.success, ...shadow.sm },
};

const variantTextColor: Record<Variant, string> = {
  primary: colors.white,
  secondary: colors.white,
  outline: colors.primary,
  ghost: colors.primary,
  danger: colors.white,
  success: colors.white,
};

const sizeStyles: Record<Size, ViewStyle> = {
  sm: { paddingVertical: spacing.sm, paddingHorizontal: spacing.md },
  md: { paddingVertical: spacing.md, paddingHorizontal: spacing.lg },
  lg: { paddingVertical: spacing.lg, paddingHorizontal: spacing.xl },
};

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.semibold,
  },
});

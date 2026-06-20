import React, { ReactNode } from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { colors, radius, spacing, shadow } from '../theme/colors';

interface Props {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  variant?: 'default' | 'elevated' | 'outlined' | 'flat';
  padding?: number;
}

export const Card: React.FC<Props> = ({
  children,
  style,
  variant = 'default',
  padding = spacing.lg,
}) => {
  const variantStyle: ViewStyle = (() => {
    switch (variant) {
      case 'elevated':
        return { ...shadow.md };
      case 'outlined':
        return { borderWidth: 1, borderColor: colors.border };
      case 'flat':
        return { backgroundColor: colors.surfaceAlt };
      default:
        return { ...shadow.sm };
    }
  })();

  return (
    <View
      style={[
        styles.base,
        variantStyle,
        { padding },
        style,
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
  },
});

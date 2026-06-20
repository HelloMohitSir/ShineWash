import React from 'react';
import { View, Text, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontSize, fontWeight, radius, spacing } from '../theme/colors';

interface Props {
  label: string;
  icon?: keyof typeof Ionicons.glyphMap;
  color?: string;
  textColor?: string;
  style?: StyleProp<ViewStyle>;
  small?: boolean;
}

export const Badge: React.FC<Props> = ({
  label,
  icon,
  color = colors.primary,
  textColor = colors.white,
  style,
  small,
}) => (
  <View
    style={[
      styles.base,
      { backgroundColor: color, paddingVertical: small ? 2 : 4, paddingHorizontal: small ? 8 : 10 },
      style,
    ]}
  >
    {icon && (
      <Ionicons
        name={icon}
        size={small ? 10 : 12}
        color={textColor}
        style={{ marginRight: 4 }}
      />
    )}
    <Text
      style={[
        styles.text,
        { color: textColor, fontSize: small ? fontSize.xs : fontSize.sm },
      ]}
    >
      {label}
    </Text>
  </View>
);

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.full,
    alignSelf: 'flex-start',
  },
  text: {
    fontWeight: fontWeight.semibold,
  },
});

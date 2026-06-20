import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import { colors, spacing, radius, shadow, fontSize, fontWeight } from '../theme/colors';
import { Card } from '../components/Card';
import { SectionTitle } from '../components/SectionTitle';
import { useApp } from '../context/AppContext';

import { CafeMenuScreen } from './CafeMenuScreen';
import { ChatbotScreen } from './ChatbotScreen';
import { PackagesScreen } from './PackagesScreen';
import { ProfileScreen } from './ProfileScreen';

const Stack = createNativeStackNavigator();

interface MoreLink {
  name: 'CafeMenu' | 'Chatbot' | 'Packages' | 'Profile';
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

const LINKS: MoreLink[] = [
  { name: 'CafeMenu', title: 'Cafe Menu', subtitle: 'Coffee, snacks & meals', icon: 'cafe-outline', color: colors.accent },
  { name: 'Packages', title: 'Wash Packages', subtitle: 'Pricing & bank offers', icon: 'pricetags-outline', color: colors.primary },
  { name: 'Chatbot', title: 'Help & Chat', subtitle: 'Ask anything 24/7', icon: 'chatbubbles-outline', color: colors.success },
  { name: 'Profile', title: 'My Profile', subtitle: 'Account & bookings', icon: 'person-circle-outline', color: colors.info },
];

const MoreHomeScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { user, cart } = useApp();
  const cartCount = cart.reduce((s, c) => s + c.quantity, 0);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primaryDark} />
      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: spacing.xxl }}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>Explore</Text>
            <Text style={styles.title}>More</Text>
          </View>
          {cartCount > 0 && (
            <View style={styles.cartPill}>
              <Ionicons name="cart" size={16} color={colors.white} />
              <Text style={styles.cartPillText}>{cartCount}</Text>
            </View>
          )}
        </View>

        <View style={styles.userRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user.avatar ?? '👤'}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userSub}>{user.membershipTier} member • {user.points} pts</Text>
          </View>
        </View>

        <SectionTitle title="Quick links" />
        <View style={styles.linkList}>
          {LINKS.map((link) => (
            <TouchableOpacity
              key={link.name}
              activeOpacity={0.7}
              onPress={() => navigation.navigate(link.name)}
              style={styles.linkWrap}
            >
              <Card style={styles.linkCard} variant="elevated">
                <View style={[styles.linkIcon, { backgroundColor: link.color + '22' }]}>
                  <Ionicons name={link.icon} size={26} color={link.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.linkTitle}>{link.title}</Text>
                  <Text style={styles.linkSubtitle}>{link.subtitle}</Text>
                </View>
                <Ionicons name="chevron-forward" size={22} color={colors.gray400} />
              </Card>
            </TouchableOpacity>
          ))}
        </View>

        <SectionTitle title="App info" />
        <Card style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Ionicons name="information-circle-outline" size={20} color={colors.primary} />
            <Text style={styles.infoText}>Shine Car Wash v1.0.0</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="globe-outline" size={20} color={colors.primary} />
            <Text style={styles.infoText}>www.shinecarwash.com</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="call-outline" size={20} color={colors.primary} />
            <Text style={styles.infoText}>+977-01-XXXXXXX</Text>
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
};

export const MoreNavigator: React.FC = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
      contentStyle: { backgroundColor: colors.background },
    }}
  >
    <Stack.Screen name="MoreHome" component={MoreHomeScreen} />
    <Stack.Screen name="CafeMenu" component={CafeMenuScreen as any} />
    <Stack.Screen name="Chatbot" component={ChatbotScreen as any} />
    <Stack.Screen name="Packages" component={PackagesScreen as any} />
    <Stack.Screen name="Profile" component={ProfileScreen as any} />
  </Stack.Navigator>
);

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomLeftRadius: radius.xl,
    borderBottomRightRadius: radius.xl,
  },
  eyebrow: { color: colors.white, opacity: 0.85, fontSize: fontSize.sm, fontWeight: fontWeight.medium },
  title: { color: colors.white, fontSize: fontSize.xxl, fontWeight: fontWeight.bold, marginTop: 2 },
  cartPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.accent,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
  },
  cartPillText: { color: colors.white, fontWeight: fontWeight.bold, marginLeft: 4 },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: spacing.lg,
    marginTop: -spacing.lg,
    backgroundColor: colors.white,
    padding: spacing.md,
    borderRadius: radius.lg,
    ...shadow.md,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  avatarText: { fontSize: 26 },
  userName: { fontSize: fontSize.lg, fontWeight: fontWeight.semibold, color: colors.text },
  userSub: { fontSize: fontSize.sm, color: colors.textSecondary, marginTop: 2 },
  linkList: { paddingHorizontal: spacing.lg },
  linkWrap: { marginBottom: spacing.md },
  linkCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.md,
  },
  linkIcon: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkTitle: { fontSize: fontSize.lg, fontWeight: fontWeight.semibold, color: colors.text },
  linkSubtitle: { fontSize: fontSize.sm, color: colors.textSecondary, marginTop: 2 },
  infoCard: { marginHorizontal: spacing.lg, padding: spacing.md, gap: spacing.sm },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: 4 },
  infoText: { fontSize: fontSize.md, color: colors.text, marginLeft: spacing.sm },
});

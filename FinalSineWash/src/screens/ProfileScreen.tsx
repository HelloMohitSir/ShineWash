import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useApp } from '../context/AppContext';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Header } from '../components/Header';
import { colors, fontSize, fontWeight, spacing, radius, shadow } from '../theme/colors';

const MENU_ITEMS = [
  { id: 'edit', icon: 'person-outline', label: 'Edit Profile', color: colors.primary },
  { id: 'vehicles', icon: 'car-outline', label: 'My Vehicles', color: colors.secondary },
  { id: 'history', icon: 'time-outline', label: 'Wash History', color: colors.info },
  { id: 'payments', icon: 'card-outline', label: 'Payment Methods', color: colors.accent },
  { id: 'notifications', icon: 'notifications-outline', label: 'Notifications', color: colors.warning },
  { id: 'language', icon: 'globe-outline', label: 'Language', color: colors.success, value: 'English' },
  { id: 'help', icon: 'help-circle-outline', label: 'Help & Support', color: colors.primary },
  { id: 'terms', icon: 'document-text-outline', label: 'Terms & Privacy', color: colors.textSecondary },
];

export const ProfileScreen: React.FC = () => {
  const { user, bookings, logout, resetData } = useApp();
  const navigation = useNavigation<any>();

  const handleMenu = (id: string) => {
    Alert.alert('Coming soon', `${id} feature will be available in the next update.`);
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: logout },
    ]);
  };

  const handleReset = () => {
    Alert.alert(
      'Reset Demo Data',
      'This will clear all bookings, requests, cart and points. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            resetData();
            Alert.alert('✅ Reset complete', 'All demo data has been cleared.');
          },
        },
      ],
    );
  };

  const tierColor =
    user.membershipTier === 'Platinum'
      ? colors.platinum
      : user.membershipTier === 'Gold'
      ? colors.gold
      : colors.silver;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Header title="Profile" subtitle="Account & settings" />
      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: spacing.xxl }}
      >
        {/* User card */}
        <View style={{ paddingHorizontal: spacing.lg, marginTop: spacing.md }}>
          <Card style={styles.userCard} variant="elevated">
            <View style={styles.userRow}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{user.avatar ?? '👤'}</Text>
              </View>
              <View style={{ flex: 1, marginLeft: spacing.md }}>
                <Text style={styles.userName}>{user.name}</Text>
                <Text style={styles.userEmail}>{user.email}</Text>
                <Text style={styles.userPhone}>{user.phone}</Text>
              </View>
              <TouchableOpacity
                style={styles.editBtn}
                onPress={() => handleMenu('edit')}
              >
                <Ionicons name="create-outline" size={18} color={colors.primary} />
              </TouchableOpacity>
            </View>

            <View style={styles.tierStrip}>
              <Ionicons
                name={
                  user.membershipTier === 'Platinum'
                    ? 'diamond'
                    : user.membershipTier === 'Gold'
                    ? 'trophy'
                    : 'medal'
                }
                size={18}
                color={tierColor}
              />
              <Text style={[styles.tierText, { color: tierColor }]}>
                {user.membershipTier} Member
              </Text>
              <Text style={styles.tierMeta}>
                • Member since {new Date(user.joinedAt).toLocaleString('default', { month: 'short', year: 'numeric' })}
              </Text>
            </View>
          </Card>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <Card style={styles.statCard} variant="default">
            <Text style={[styles.statValue, { color: colors.primary }]}>
              {bookings.length}
            </Text>
            <Text style={styles.statLabel}>Bookings</Text>
          </Card>
          <Card style={styles.statCard} variant="default">
            <Text style={[styles.statValue, { color: colors.success }]}>
              {user.points}
            </Text>
            <Text style={styles.statLabel}>Points</Text>
          </Card>
          <Card style={styles.statCard} variant="default">
            <Text style={[styles.statValue, { color: colors.accent }]}>
              {user.visits}
            </Text>
            <Text style={styles.statLabel}>Visits</Text>
          </Card>
        </View>

        {/* Menu */}
        <View style={{ paddingHorizontal: spacing.lg, marginTop: spacing.md }}>
          {MENU_ITEMS.map((item) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => handleMenu(item.id)}
              activeOpacity={0.85}
              style={styles.menuItem}
            >
              <View
                style={[styles.menuIcon, { backgroundColor: item.color + '15' }]}
              >
                <Ionicons name={item.icon as any} size={20} color={item.color} />
              </View>
              <Text style={styles.menuLabel}>{item.label}</Text>
              {item.value ? (
                <Text style={styles.menuValue}>{item.value}</Text>
              ) : null}
              <Ionicons
                name="chevron-forward"
                size={18}
                color={colors.textMuted}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Actions */}
        <View style={{ paddingHorizontal: spacing.lg, marginTop: spacing.lg }}>
          <Button
            title="Chat with Support"
            icon="chatbubbles"
            variant="outline"
            fullWidth
            onPress={() => navigation.navigate('Chatbot')}
            style={{ marginBottom: spacing.sm }}
          />
          <Button
            title="Reset Demo Data"
            icon="refresh"
            variant="ghost"
            fullWidth
            onPress={handleReset}
          />
          <Button
            title="Logout"
            icon="log-out"
            variant="danger"
            fullWidth
            onPress={handleLogout}
            style={{ marginTop: spacing.sm }}
          />
        </View>

        <Text style={styles.versionText}>Shine Car Wash v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  userCard: { padding: spacing.lg },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primary + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 32,
  },
  userName: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.text,
  },
  userEmail: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  userPhone: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  editBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary + '15',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tierStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  tierText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    marginLeft: 6,
  },
  tierMeta: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginLeft: spacing.sm,
  },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    marginTop: spacing.md,
  },
  statCard: {
    flex: 1,
    marginHorizontal: 4,
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  statValue: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
  },
  statLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: 4,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    marginBottom: 4,
    borderRadius: radius.md,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  menuLabel: {
    flex: 1,
    fontSize: fontSize.md,
    color: colors.text,
    fontWeight: fontWeight.medium,
  },
  menuValue: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginRight: spacing.sm,
  },
  versionText: {
    textAlign: 'center',
    fontSize: fontSize.xs,
    color: colors.textMuted,
    marginTop: spacing.xl,
  },
});

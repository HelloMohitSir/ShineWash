import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useApp } from '../context/AppContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { QuickAction } from '../components/QuickAction';
import { SectionTitle } from '../components/SectionTitle';
import { Badge } from '../components/Badge';
import { WASH_PACKAGES, BANK_PARTNERS } from '../data/packages';
import { colors, fontSize, fontWeight, spacing, radius, shadow } from '../theme/colors';

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { user } = useApp();

  const tierColor =
    user.membershipTier === 'Platinum'
      ? colors.platinum
      : user.membershipTier === 'Gold'
      ? colors.gold
      : colors.silver;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primaryDark} />
      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: spacing.xxl }}
      >
        {/* Hero Header */}
        <View style={styles.hero}>
          <View style={styles.heroTopRow}>
            <View>
              <Text style={styles.greeting}>Namaste,</Text>
              <Text style={styles.userName}>{user.name} 👋</Text>
            </View>
            <TouchableOpacity
              style={styles.profileBtn}
              onPress={() => navigation.navigate('More')}
            >
              <Text style={styles.profileAvatar}>{user.avatar ?? '👤'}</Text>
            </TouchableOpacity>
          </View>

          {/* Membership Card */}
          <Card style={styles.membershipCard} variant="elevated">
            <View style={styles.membershipHeader}>
              <View>
                <Text style={styles.memLabel}>Membership</Text>
                <View style={styles.tierRow}>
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
                  <Text style={[styles.tierName, { color: tierColor }]}>
                    {user.membershipTier}
                  </Text>
                </View>
              </View>
              <Badge
                label={`${user.points} pts`}
                icon="star"
                color={colors.accent}
              />
            </View>

            <View style={styles.memStats}>
              <View style={styles.memStat}>
                <Text style={styles.memStatValue}>{user.visits}</Text>
                <Text style={styles.memStatLabel}>Visits</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.memStat}>
                <Text style={styles.memStatValue}>
                  NPR {user.totalSpent.toLocaleString()}
                </Text>
                <Text style={styles.memStatLabel}>Total Spent</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.memStat}>
                <Text style={styles.memStatValue}>
                  {user.membershipTier === 'Silver'
                    ? '650'
                    : user.membershipTier === 'Gold'
                    ? '1500'
                    : 'Max'}
                </Text>
                <Text style={styles.memStatLabel}>
                  {user.membershipTier === 'Platinum' ? 'Tier' : 'To Next'}
                </Text>
              </View>
            </View>
          </Card>
        </View>

        {/* Quick Actions */}
        <SectionTitle title="Quick Actions" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: spacing.lg }}
        >
          <QuickAction
            icon="calendar-outline"
            label="Book Wash"
            color={colors.primary}
            onPress={() => navigation.navigate('MainTabs', { screen: 'Booking' })}
          />
          <QuickAction
            icon="car-sport-outline"
            label="Pick & Drop"
            color={colors.secondary}
            onPress={() => navigation.navigate('MainTabs', { screen: 'PickDrop' })}
          />
          <QuickAction
            icon="cafe-outline"
            label="Cafe"
            color={colors.accent}
            onPress={() => navigation.navigate('More', { screen: 'CafeMenu' })}
          />
          <QuickAction
            icon="chatbubbles-outline"
            label="Chat"
            color={colors.info}
            onPress={() => navigation.navigate('More', { screen: 'Chatbot' })}
          />
          <QuickAction
            icon="gift-outline"
            label="Rewards"
            color={colors.success}
            onPress={() => navigation.navigate('MainTabs', { screen: 'Rewards' })}
          />
        </ScrollView>

        {/* Featured Packages */}
        <SectionTitle
          title="Popular Packages"
          subtitle="Best sellers this month"
          actionLabel="See all"
          onAction={() => navigation.navigate('MainTabs', { screen: 'Booking' })}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: spacing.lg }}
        >
          {WASH_PACKAGES.filter((p) => p.popular || p.id === 'ultimate' || p.id === 'basic').map(
            (pkg) => (
              <TouchableOpacity
                key={pkg.id}
                activeOpacity={0.85}
                onPress={() => navigation.navigate('MainTabs', { screen: 'Booking' })}
                style={styles.pkgCard}
              >
                {pkg.popular && (
                  <Badge
                    label="POPULAR"
                    icon="flame"
                    color={colors.accent}
                    style={styles.popularBadge}
                    small
                  />
                )}
                <View
                  style={[
                    styles.pkgIcon,
                    { backgroundColor: colors.primary + '15' },
                  ]}
                >
                  <Ionicons
                    name={pkg.icon as any}
                    size={32}
                    color={colors.primary}
                  />
                </View>
                <Text style={styles.pkgName}>{pkg.name}</Text>
                <Text style={styles.pkgDesc} numberOfLines={2}>
                  {pkg.description}
                </Text>
                <View style={styles.pkgPriceRow}>
                  <Text style={styles.pkgPrice}>NPR {pkg.price}</Text>
                  {pkg.bankPrice && (
                    <Text style={styles.pkgBankPrice}>
                      Bank: NPR {pkg.bankPrice}
                    </Text>
                  )}
                </View>
              </TouchableOpacity>
            ),
          )}
        </ScrollView>

        {/* Bank Partners */}
        <SectionTitle
          title="Bank Offers"
          subtitle="Save more with partner banks"
          actionLabel="View all"
          onAction={() => navigation.navigate('More', { screen: 'Packages' })}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: spacing.lg }}
        >
          {BANK_PARTNERS.map((bank) => (
            <Card key={bank.id} style={styles.bankCard} variant="elevated">
              <View
                style={[styles.bankLogo, { backgroundColor: bank.logoColor }]}
              >
                <Text style={styles.bankLogoText}>{bank.name.split(' ')[0][0]}</Text>
              </View>
              <Text style={styles.bankName}>{bank.name}</Text>
              <Badge
                label={bank.discountLabel}
                color={colors.success}
                style={{ marginTop: spacing.sm }}
                small
              />
              <Text style={styles.bankDesc} numberOfLines={2}>
                {bank.description}
              </Text>
            </Card>
          ))}
        </ScrollView>

        {/* CTA */}
        <View style={{ paddingHorizontal: spacing.lg, marginTop: spacing.xl }}>
          <Button
            title="Book Your Wash Now"
            icon="calendar"
            size="lg"
            fullWidth
            onPress={() => navigation.navigate('MainTabs', { screen: 'Booking' })}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  hero: {
    backgroundColor: colors.primary,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
    borderBottomLeftRadius: radius.xl,
    borderBottomRightRadius: radius.xl,
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  greeting: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: fontSize.sm,
  },
  userName: {
    color: colors.white,
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    marginTop: 2,
  },
  profileBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileAvatar: {
    fontSize: 24,
  },
  membershipCard: {
    backgroundColor: colors.white,
  },
  membershipHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  memLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    fontWeight: fontWeight.medium,
  },
  tierRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  tierName: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    marginLeft: 6,
  },
  memStats: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  memStat: {
    flex: 1,
    alignItems: 'center',
  },
  memStatValue: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    color: colors.text,
  },
  memStatLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: colors.divider,
  },
  pkgCard: {
    width: 200,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginRight: spacing.md,
    ...shadow.sm,
    position: 'relative',
  },
  popularBadge: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
  },
  pkgIcon: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  pkgName: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    color: colors.text,
  },
  pkgDesc: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: 4,
    minHeight: 28,
  },
  pkgPriceRow: {
    marginTop: spacing.sm,
  },
  pkgPrice: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.primary,
  },
  pkgBankPrice: {
    fontSize: fontSize.xs,
    color: colors.success,
    marginTop: 2,
    fontWeight: fontWeight.semibold,
  },
  bankCard: {
    width: 220,
    marginRight: spacing.md,
    padding: spacing.lg,
  },
  bankLogo: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  bankLogoText: {
    color: colors.white,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
  },
  bankName: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    color: colors.text,
  },
  bankDesc: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    lineHeight: 16,
  },
});

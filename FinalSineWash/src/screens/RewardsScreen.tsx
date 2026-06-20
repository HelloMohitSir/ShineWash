import React, { useState } from 'react';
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
import { useApp } from '../context/AppContext';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Header } from '../components/Header';
import { REWARDS } from '../data/packages';
import { colors, fontSize, fontWeight, spacing, radius, shadow } from '../theme/colors';

const TIERS = [
  {
    id: 'Silver',
    min: 0,
    max: 999,
    color: colors.silver,
    icon: 'medal-outline',
    perks: ['5% off all packages', 'Free coffee monthly', 'Birthday surprise'],
  },
  {
    id: 'Gold',
    min: 1000,
    max: 2499,
    color: colors.gold,
    icon: 'trophy-outline',
    perks: ['10% off all packages', 'Priority booking', 'Free coffee weekly', 'Birthday free wash'],
  },
  {
    id: 'Platinum',
    min: 2500,
    max: 99999,
    color: colors.platinum,
    icon: 'diamond-outline',
    perks: [
      '15% off all packages',
      'VIP priority lane',
      'Free monthly wash',
      'Free pickup & drop',
      'Cafe credit NPR 500/mo',
    ],
  },
];

export const RewardsScreen: React.FC = () => {
  const { user } = useApp();
  const [redeemed, setRedeemed] = useState<string[]>([]);

  const tierColor =
    user.membershipTier === 'Platinum'
      ? colors.platinum
      : user.membershipTier === 'Gold'
      ? colors.gold
      : colors.silver;

  const currentTier = TIERS.find((t) => t.id === user.membershipTier)!;
  const nextTier =
    user.membershipTier === 'Silver'
      ? TIERS[1]
      : user.membershipTier === 'Gold'
      ? TIERS[2]
      : null;

  const pointsToNext = nextTier ? nextTier.min - user.points : 0;
  const progressPct = nextTier
    ? Math.min(100, ((user.points - currentTier.min) / (nextTier.min - currentTier.min)) * 100)
    : 100;

  const handleRedeem = (rewardId: string, pointsRequired: number, title: string) => {
    if (redeemed.includes(rewardId)) {
      Alert.alert('Already redeemed', 'You have already used this reward.');
      return;
    }
    if (user.points < pointsRequired) {
      Alert.alert(
        'Not enough points',
        `You need ${pointsRequired - user.points} more points for this reward.`,
      );
      return;
    }
    Alert.alert(
      '🎁 Redeem Reward?',
      `Use ${pointsRequired} points for: ${title}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Redeem',
          onPress: () => {
            setRedeemed((p) => [...p, rewardId]);
            Alert.alert(
              '🎉 Redeemed!',
              `Your "${title}" reward is now active. Show this at the counter.`,
            );
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Header title="Rewards" subtitle="Membership & points" />
      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: spacing.xxl }}
      >
        {/* Tier Card */}
        <View style={{ paddingHorizontal: spacing.lg, marginTop: spacing.md }}>
          <Card style={styles.tierCard} variant="elevated">
            <View style={styles.tierHeader}>
              <View style={[styles.tierIcon, { backgroundColor: tierColor + '20' }]}>
                <Ionicons
                  name={currentTier.icon as any}
                  size={32}
                  color={tierColor}
                />
              </View>
              <View style={{ flex: 1, marginLeft: spacing.md }}>
                <Text style={styles.tierName}>{user.membershipTier} Member</Text>
                <Text style={styles.tierPoints}>{user.points} points</Text>
              </View>
            </View>

            {/* Progress bar */}
            {nextTier && (
              <View style={{ marginTop: spacing.lg }}>
                <View style={styles.progressLabelRow}>
                  <Text style={styles.progressLabel}>
                    {pointsToNext} pts to {nextTier.id}
                  </Text>
                  <Text style={styles.progressPct}>{Math.round(progressPct)}%</Text>
                </View>
                <View style={styles.progressBg}>
                  <View
                    style={[
                      styles.progressFill,
                      {
                        width: `${progressPct}%`,
                        backgroundColor: nextTier.color,
                      },
                    ]}
                  />
                </View>
              </View>
            )}

            {/* Perks */}
            <View style={{ marginTop: spacing.lg }}>
              <Text style={styles.perksTitle}>Your Perks</Text>
              {currentTier.perks.map((p) => (
                <View key={p} style={styles.perkRow}>
                  <Ionicons name="checkmark-circle" size={16} color={tierColor} />
                  <Text style={styles.perkText}>{p}</Text>
                </View>
              ))}
            </View>
          </Card>
        </View>

        {/* Tier ladder */}
        <View style={{ paddingHorizontal: spacing.lg, marginTop: spacing.xl }}>
          <Text style={styles.sectionTitle}>Membership Tiers</Text>
          {TIERS.map((t) => {
            const isCurrent = t.id === user.membershipTier;
            return (
              <Card
                key={t.id}
                style={[
                  styles.tierRow,
                  isCurrent && { borderWidth: 2, borderColor: t.color },
                ]}
                variant={isCurrent ? 'elevated' : 'default'}
              >
                <View style={[styles.tierRowIcon, { backgroundColor: t.color + '20' }]}>
                  <Ionicons name={t.icon as any} size={22} color={t.color} />
                </View>
                <View style={{ flex: 1, marginLeft: spacing.md }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={[styles.tierRowName, { color: t.color }]}>{t.id}</Text>
                    {isCurrent && (
                      <Badge
                        label="CURRENT"
                        small
                        color={t.color}
                        style={{ marginLeft: spacing.sm }}
                      />
                    )}
                  </View>
                  <Text style={styles.tierRowRange}>
                    {t.min} - {t.max === 99999 ? '∞' : t.max} points
                  </Text>
                </View>
              </Card>
            );
          })}
        </View>

        {/* Rewards catalog */}
        <View style={{ marginTop: spacing.xl }}>
          <Text style={[styles.sectionTitle, { paddingHorizontal: spacing.lg }]}>
            Redeem Points
          </Text>
          <View style={styles.rewardsList}>
            {REWARDS.map((r) => {
              const canAfford = user.points >= r.pointsRequired;
              const isRedeemed = redeemed.includes(r.id);
              return (
                <Card
                  key={r.id}
                  style={[
                    styles.rewardCard,
                    !canAfford && styles.rewardDisabled,
                    isRedeemed && { borderColor: colors.success, borderWidth: 2 },
                  ]}
                  variant="elevated"
                >
                  <View style={[styles.rewardIcon, { backgroundColor: colors.accent + '15' }]}>
                    <Ionicons name={r.icon as any} size={26} color={colors.accent} />
                  </View>
                  <View style={{ flex: 1, marginLeft: spacing.md }}>
                    <Text style={styles.rewardTitle}>{r.title}</Text>
                    <Text style={styles.rewardDesc} numberOfLines={2}>
                      {r.description}
                    </Text>
                    <View style={styles.rewardPointsRow}>
                      <Ionicons name="star" size={14} color={colors.accent} />
                      <Text style={styles.rewardPoints}>{r.pointsRequired} pts</Text>
                    </View>
                  </View>
                  <TouchableOpacity
                    disabled={!canAfford || isRedeemed}
                    onPress={() => handleRedeem(r.id, r.pointsRequired, r.title)}
                    style={[
                      styles.redeemBtn,
                      {
                        backgroundColor: isRedeemed
                          ? colors.success
                          : canAfford
                          ? colors.primary
                          : colors.surfaceAlt,
                      },
                    ]}
                  >
                    <Ionicons
                      name={isRedeemed ? 'checkmark' : 'gift'}
                      size={18}
                      color={isRedeemed || canAfford ? colors.white : colors.textMuted}
                    />
                    <Text
                      style={[
                        styles.redeemText,
                        {
                          color: isRedeemed || canAfford ? colors.white : colors.textMuted,
                        },
                      ]}
                    >
                      {isRedeemed ? 'Used' : canAfford ? 'Redeem' : 'Locked'}
                    </Text>
                  </TouchableOpacity>
                </Card>
              );
            })}
          </View>
        </View>

        {/* How to earn */}
        <View style={{ paddingHorizontal: spacing.lg, marginTop: spacing.xl }}>
          <Text style={styles.sectionTitle}>How to Earn Points</Text>
          <Card style={styles.earnCard}>
            <View style={styles.earnRow}>
              <View style={[styles.earnIcon, { backgroundColor: colors.success + '15' }]}>
                <Ionicons name="water" size={20} color={colors.success} />
              </View>
              <View style={{ flex: 1, marginLeft: spacing.md }}>
                <Text style={styles.earnTitle}>Every wash earns points</Text>
                <Text style={styles.earnDesc}>1 point for every NPR 10 you spend</Text>
              </View>
              <Text style={styles.earnValue}>1 pt / 10 NPR</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.earnRow}>
              <View style={[styles.earnIcon, { backgroundColor: colors.info + '15' }]}>
                <Ionicons name="people" size={20} color={colors.info} />
              </View>
              <View style={{ flex: 1, marginLeft: spacing.md }}>
                <Text style={styles.earnTitle}>Refer a friend</Text>
                <Text style={styles.earnDesc}>Get 100 pts when they book first wash</Text>
              </View>
              <Text style={styles.earnValue}>+100 pts</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.earnRow}>
              <View style={[styles.earnIcon, { backgroundColor: colors.accent + '15' }]}>
                <Ionicons name="star" size={20} color={colors.accent} />
              </View>
              <View style={{ flex: 1, marginLeft: spacing.md }}>
                <Text style={styles.earnTitle}>Birthday bonus</Text>
                <Text style={styles.earnDesc}>2x points on birthday month</Text>
              </View>
              <Text style={styles.earnValue}>2x pts</Text>
            </View>
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  tierCard: {
    backgroundColor: colors.surface,
  },
  tierHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tierIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tierName: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    color: colors.text,
  },
  tierPoints: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    marginTop: 2,
  },
  progressLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  progressLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    fontWeight: fontWeight.medium,
  },
  progressPct: {
    fontSize: fontSize.xs,
    color: colors.text,
    fontWeight: fontWeight.bold,
  },
  progressBg: {
    height: 8,
    backgroundColor: colors.surfaceAlt,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  perksTitle: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  perkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  perkText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginLeft: 6,
    flex: 1,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.text,
    marginBottom: spacing.md,
  },
  tierRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  tierRowIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tierRowName: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
  },
  tierRowRange: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: 2,
  },
  rewardsList: {
    paddingHorizontal: spacing.lg,
  },
  rewardCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  rewardDisabled: { opacity: 0.7 },
  rewardIcon: {
    width: 50,
    height: 50,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rewardTitle: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    color: colors.text,
  },
  rewardDesc: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: 2,
  },
  rewardPointsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  rewardPoints: {
    fontSize: fontSize.xs,
    color: colors.accent,
    fontWeight: fontWeight.bold,
    marginLeft: 4,
  },
  redeemBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
  },
  redeemText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    marginLeft: 4,
  },
  earnCard: {
    padding: spacing.md,
  },
  earnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  earnIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  earnTitle: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    color: colors.text,
  },
  earnDesc: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: 2,
  },
  earnValue: {
    fontSize: fontSize.xs,
    color: colors.primary,
    fontWeight: fontWeight.bold,
  },
  divider: {
    height: 1,
    backgroundColor: colors.divider,
    marginVertical: 2,
  },
});

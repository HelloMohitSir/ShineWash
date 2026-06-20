import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Header } from '../components/Header';
import { colors, fontSize, fontWeight, spacing, radius, shadow } from '../theme/colors';
import { RootStackParamList } from '../types';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Payment'>;
type Rt = RouteProp<RootStackParamList, 'Payment'>;

const PAYMENT_METHODS = [
  { id: 'cash', label: 'Cash on Wash', icon: 'cash-outline' },
  { id: 'esewa', label: 'eSewa', icon: 'phone-portrait-outline' },
  { id: 'khalti', label: 'Khalti', icon: 'wallet-outline' },
  { id: 'card', label: 'Credit / Debit Card', icon: 'card-outline' },
  { id: 'bank', label: 'Bank Transfer', icon: 'business-outline' },
];

export const PaymentScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Rt>();
  const { amount, description } = route.params;

  const [method, setMethod] = useState('cash');
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExp, setCardExp] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [promo, setPromo] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  const discount = promoApplied ? Math.round(amount * 0.1) : 0;
  const finalAmount = amount - discount;

  const handleApplyPromo = () => {
    if (promo.trim().toUpperCase() === 'SHINE10') {
      setPromoApplied(true);
      Alert.alert('Promo applied!', 'You got 10% off.');
    } else if (promo.trim()) {
      Alert.alert('Invalid code', 'Try SHINE10 for 10% off.');
    }
  };

  const handlePay = () => {
    if (method === 'card' && (!cardNumber || !cardName || !cardExp || !cardCvv)) {
      Alert.alert('Card details incomplete', 'Please fill all card fields.');
      return;
    }
    Alert.alert(
      '✅ Payment Successful!',
      `NPR ${finalAmount.toLocaleString()} paid via ${
        PAYMENT_METHODS.find((p) => p.id === method)?.label
      }.\n\nYour booking is confirmed. See you at Shine!`,
      [
        {
          text: 'Done',
          onPress: () => navigation.navigate('MainTabs' as never),
        },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Header
        title="Payment"
        subtitle={description}
        onBack={() => navigation.goBack()}
      />
      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* Amount */}
        <View style={{ paddingHorizontal: spacing.lg, marginTop: spacing.md }}>
          <Card style={styles.amountCard} variant="elevated">
            <Text style={styles.amountLabel}>Amount Due</Text>
            <Text style={styles.amountValue}>NPR {finalAmount.toLocaleString()}</Text>
            {discount > 0 && (
              <Text style={styles.amountDiscount}>
                You saved NPR {discount} with promo!
              </Text>
            )}
          </Card>
        </View>

        {/* Promo */}
        <View style={{ paddingHorizontal: spacing.lg, marginTop: spacing.lg }}>
          <Text style={styles.sectionTitle}>Have a promo code?</Text>
          <View style={styles.promoRow}>
            <View style={styles.promoInputWrap}>
              <Ionicons name="pricetag" size={18} color={colors.primary} />
              <TextInput
                style={styles.promoInput}
                placeholder="Enter code (try SHINE10)"
                placeholderTextColor={colors.textMuted}
                value={promo}
                onChangeText={setPromo}
                autoCapitalize="characters"
                editable={!promoApplied}
              />
            </View>
            <TouchableOpacity
              onPress={handleApplyPromo}
              disabled={promoApplied}
              style={[
                styles.promoBtn,
                promoApplied && { backgroundColor: colors.success },
              ]}
            >
              <Text style={styles.promoBtnText}>
                {promoApplied ? 'Applied' : 'Apply'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Method selection */}
        <View style={{ paddingHorizontal: spacing.lg, marginTop: spacing.lg }}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          {PAYMENT_METHODS.map((m) => {
            const active = method === m.id;
            return (
              <TouchableOpacity
                key={m.id}
                onPress={() => setMethod(m.id)}
                activeOpacity={0.85}
                style={[styles.methodItem, active && styles.methodItemActive]}
              >
                <View
                  style={[
                    styles.methodIcon,
                    { backgroundColor: active ? colors.primary : colors.surfaceAlt },
                  ]}
                >
                  <Ionicons
                    name={m.icon as any}
                    size={22}
                    color={active ? colors.white : colors.textSecondary}
                  />
                </View>
                <Text
                  style={[
                    styles.methodLabel,
                    active && { color: colors.primary, fontWeight: fontWeight.bold },
                  ]}
                >
                  {m.label}
                </Text>
                <Ionicons
                  name={active ? 'radio-button-on' : 'radio-button-off'}
                  size={22}
                  color={active ? colors.primary : colors.textMuted}
                />
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Card form */}
        {method === 'card' && (
          <View style={{ paddingHorizontal: spacing.lg, marginTop: spacing.lg }}>
            <Card style={styles.cardForm} variant="elevated">
              <Text style={styles.sectionTitle}>Card Details</Text>
              <Text style={styles.label}>Card Number</Text>
              <TextInput
                style={styles.input}
                placeholder="1234 5678 9012 3456"
                placeholderTextColor={colors.textMuted}
                keyboardType="number-pad"
                maxLength={19}
                value={cardNumber}
                onChangeText={setCardNumber}
              />
              <Text style={styles.label}>Cardholder Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Full name on card"
                placeholderTextColor={colors.textMuted}
                value={cardName}
                onChangeText={setCardName}
              />
              <View style={{ flexDirection: 'row' }}>
                <View style={{ flex: 1, marginRight: spacing.sm }}>
                  <Text style={styles.label}>Expiry</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="MM/YY"
                    placeholderTextColor={colors.textMuted}
                    keyboardType="number-pad"
                    maxLength={5}
                    value={cardExp}
                    onChangeText={setCardExp}
                  />
                </View>
                <View style={{ flex: 1, marginLeft: spacing.sm }}>
                  <Text style={styles.label}>CVV</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="•••"
                    placeholderTextColor={colors.textMuted}
                    keyboardType="number-pad"
                    maxLength={4}
                    secureTextEntry
                    value={cardCvv}
                    onChangeText={setCardCvv}
                  />
                </View>
              </View>
            </Card>
          </View>
        )}

        {/* Security note */}
        <View style={styles.securityNote}>
          <Ionicons name="shield-checkmark" size={16} color={colors.success} />
          <Text style={styles.securityText}>
            Secure payment • 256-bit SSL encryption
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View>
          <Text style={styles.footerLabel}>Pay Total</Text>
          <Text style={styles.footerPrice}>NPR {finalAmount.toLocaleString()}</Text>
        </View>
        <Button
          title="Pay Now"
          icon="lock-closed"
          onPress={handlePay}
          style={{ paddingHorizontal: spacing.xl }}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  amountCard: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  amountLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: fontWeight.medium,
  },
  amountValue: {
    fontSize: 40,
    fontWeight: fontWeight.bold,
    color: colors.primary,
    marginTop: spacing.sm,
  },
  amountDiscount: {
    fontSize: fontSize.sm,
    color: colors.success,
    marginTop: spacing.sm,
    fontWeight: fontWeight.semibold,
  },
  sectionTitle: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  promoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  promoInputWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  promoInput: {
    flex: 1,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    fontSize: fontSize.md,
    color: colors.text,
  },
  promoBtn: {
    marginLeft: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
  },
  promoBtnText: {
    color: colors.white,
    fontWeight: fontWeight.bold,
    fontSize: fontSize.sm,
  },
  methodItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: radius.md,
    marginBottom: spacing.sm,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  methodItemActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary + '05',
  },
  methodIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  methodLabel: {
    flex: 1,
    fontSize: fontSize.md,
    color: colors.text,
  },
  cardForm: { padding: spacing.lg },
  label: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    fontWeight: fontWeight.medium,
    marginBottom: 4,
    marginTop: spacing.sm,
  },
  input: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: fontSize.md,
    color: colors.text,
    fontWeight: fontWeight.semibold,
  },
  securityNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.lg,
  },
  securityText: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginLeft: 6,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    ...shadow.lg,
  },
  footerLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  footerPrice: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    color: colors.primary,
  },
});

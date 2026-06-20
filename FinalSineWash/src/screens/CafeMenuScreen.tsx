import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { Header } from '../components/Header';
import { CAFE_CATEGORIES, CAFE_MENU } from '../data/cafeMenu';
import { colors, fontSize, fontWeight, spacing, radius, shadow } from '../theme/colors';

export const CafeMenuScreen: React.FC = () => {
  const { addToCart, cart, updateCartQty, removeFromCart } = useApp();
  const [activeCat, setActiveCat] = useState(CAFE_CATEGORIES[0].id);
  const [showCart, setShowCart] = useState(false);

  const filtered = useMemo(
    () => CAFE_MENU.filter((m) => m.category === activeCat),
    [activeCat],
  );

  const cartCount = cart.reduce((s, c) => s + c.quantity, 0);
  const cartTotal = cart.reduce((s, c) => s + c.quantity * c.item.price, 0);

  const handlePlaceOrder = () => {
    if (cart.length === 0) {
      Alert.alert('Cart is empty', 'Add some items before ordering.');
      return;
    }
    Alert.alert(
      '☕ Order Placed!',
      `Your cafe order of NPR ${cartTotal.toLocaleString()} is confirmed.\n\nReady in 10-15 minutes. Show order ID at counter.`,
      [{ text: 'Awesome', onPress: () => cart.forEach((c) => removeFromCart(c.item.id)) }],
    );
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Header
        title="Cafe"
        subtitle="While you wait"
        rightIcon={cartCount > 0 ? 'cart' : undefined}
        onRightPress={() => setShowCart(true)}
      />

      {!showCart ? (
        <ScrollView
          style={{ flex: 1 }}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: cartCount > 0 ? 100 : spacing.xxl }}
        >
          {/* Banner */}
          <View style={styles.banner}>
            <View>
              <Text style={styles.bannerTitle}>Wash + Cafe Combo ☕</Text>
              <Text style={styles.bannerSub}>
                Book any wash & get 10% off cafe orders
              </Text>
            </View>
            <Ionicons name="cafe" size={48} color={colors.white + 'AA'} />
          </View>

          {/* Category chips */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.catRow}
          >
            {CAFE_CATEGORIES.map((cat) => {
              const active = activeCat === cat.id;
              return (
                <TouchableOpacity
                  key={cat.id}
                  onPress={() => setActiveCat(cat.id)}
                  style={[styles.catChip, active && styles.catChipActive]}
                >
                  <Ionicons
                    name={cat.icon as any}
                    size={18}
                    color={active ? colors.white : colors.primary}
                  />
                  <Text
                    style={[styles.catText, active && { color: colors.white }]}
                  >
                    {cat.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Items */}
          <View style={{ paddingHorizontal: spacing.lg }}>
            {filtered.map((item) => {
              const inCart = cart.find((c) => c.item.id === item.id);
              return (
                <Card key={item.id} style={styles.itemCard} variant="elevated">
                  <View style={[styles.itemImg, { backgroundColor: item.color }]}>
                    <Ionicons name={item.image as any} size={36} color={colors.white} />
                  </View>
                  <View style={{ flex: 1, marginLeft: spacing.md }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Text style={styles.itemName} numberOfLines={1}>
                        {item.name}
                      </Text>
                      {item.veg ? (
                        <View style={[styles.vegDot, { borderColor: colors.success }]}>
                          <View style={[styles.vegInner, { backgroundColor: colors.success }]} />
                        </View>
                      ) : (
                        <View style={[styles.vegDot, { borderColor: colors.error }]}>
                          <View style={[styles.vegInner, { backgroundColor: colors.error }]} />
                        </View>
                      )}
                    </View>
                    <Text style={styles.itemDesc} numberOfLines={2}>
                      {item.description}
                    </Text>
                    <View style={styles.itemBottomRow}>
                      <Text style={styles.itemPrice}>NPR {item.price}</Text>
                      {inCart ? (
                        <View style={styles.qtyRow}>
                          <TouchableOpacity
                            onPress={() => updateCartQty(item.id, inCart.quantity - 1)}
                            style={styles.qtyBtn}
                          >
                            <Ionicons name="remove" size={14} color={colors.primary} />
                          </TouchableOpacity>
                          <Text style={styles.qtyText}>{inCart.quantity}</Text>
                          <TouchableOpacity
                            onPress={() => updateCartQty(item.id, inCart.quantity + 1)}
                            style={styles.qtyBtn}
                          >
                            <Ionicons name="add" size={14} color={colors.primary} />
                          </TouchableOpacity>
                        </View>
                      ) : (
                        <TouchableOpacity
                          onPress={() => addToCart(item)}
                          style={styles.addBtn}
                        >
                          <Ionicons name="add" size={16} color={colors.white} />
                          <Text style={styles.addBtnText}>ADD</Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  </View>
                </Card>
              );
            })}
          </View>
        </ScrollView>
      ) : (
        // Cart view
        <ScrollView
          style={{ flex: 1 }}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: spacing.lg, paddingBottom: 120 }}
        >
          <TouchableOpacity onPress={() => setShowCart(false)} style={styles.backLink}>
            <Ionicons name="chevron-back" size={18} color={colors.primary} />
            <Text style={styles.backLinkText}>Back to menu</Text>
          </TouchableOpacity>

          <Text style={styles.cartTitle}>Your Order</Text>

          {cart.length === 0 ? (
            <Card style={{ padding: spacing.xl, alignItems: 'center' }}>
              <Ionicons name="cart-outline" size={48} color={colors.textMuted} />
              <Text style={styles.emptyTitle}>Cart is empty</Text>
              <Text style={styles.emptyDesc}>Browse our menu and add items</Text>
            </Card>
          ) : (
            <>
              {cart.map((c) => (
                <Card key={c.item.id} style={styles.cartItem} variant="default">
                  <View style={[styles.cartImg, { backgroundColor: c.item.color }]}>
                    <Ionicons name={c.item.image as any} size={22} color={colors.white} />
                  </View>
                  <View style={{ flex: 1, marginLeft: spacing.md }}>
                    <Text style={styles.cartName}>{c.item.name}</Text>
                    <Text style={styles.cartPrice}>
                      NPR {c.item.price} × {c.quantity} = NPR {c.item.price * c.quantity}
                    </Text>
                  </View>
                  <View style={styles.qtyRow}>
                    <TouchableOpacity
                      onPress={() => updateCartQty(c.item.id, c.quantity - 1)}
                      style={styles.qtyBtn}
                    >
                      <Ionicons name="remove" size={14} color={colors.primary} />
                    </TouchableOpacity>
                    <Text style={styles.qtyText}>{c.quantity}</Text>
                    <TouchableOpacity
                      onPress={() => updateCartQty(c.item.id, c.quantity + 1)}
                      style={styles.qtyBtn}
                    >
                      <Ionicons name="add" size={14} color={colors.primary} />
                    </TouchableOpacity>
                  </View>
                </Card>
              ))}

              <Card style={styles.cartSummary} variant="elevated">
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Subtotal</Text>
                  <Text style={styles.summaryValue}>NPR {cartTotal}</Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Service charge (5%)</Text>
                  <Text style={styles.summaryValue}>NPR {Math.round(cartTotal * 0.05)}</Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryTotal}>Total</Text>
                  <Text style={styles.summaryTotalValue}>
                    NPR {Math.round(cartTotal * 1.05)}
                  </Text>
                </View>
              </Card>
            </>
          )}
        </ScrollView>
      )}

      {cartCount > 0 && (
        <View style={styles.footer}>
          <View>
            <Text style={styles.footerLabel}>{cartCount} items in cart</Text>
            <Text style={styles.footerPrice}>
              NPR {Math.round(cartTotal * 1.05)}
            </Text>
          </View>
          {!showCart ? (
            <Button
              title="View Cart"
              icon="cart"
              onPress={() => setShowCart(true)}
              style={{ paddingHorizontal: spacing.lg }}
            />
          ) : (
            <Button
              title="Place Order"
              icon="checkmark-circle"
              onPress={handlePlaceOrder}
              style={{ paddingHorizontal: spacing.lg }}
            />
          )}
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.accent,
    margin: spacing.lg,
    padding: spacing.lg,
    borderRadius: radius.lg,
    ...shadow.md,
  },
  bannerTitle: {
    color: colors.white,
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
  },
  bannerSub: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: fontSize.xs,
    marginTop: 4,
  },
  catRow: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },
  catChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    borderWidth: 1.5,
    borderColor: colors.primary,
    marginRight: spacing.sm,
    backgroundColor: colors.white,
  },
  catChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  catText: {
    fontSize: fontSize.sm,
    color: colors.primary,
    fontWeight: fontWeight.semibold,
    marginLeft: 6,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    padding: spacing.md,
  },
  itemImg: {
    width: 64,
    height: 64,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemName: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    color: colors.text,
    flex: 1,
  },
  vegDot: {
    width: 14,
    height: 14,
    borderWidth: 1.5,
    borderRadius: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },
  vegInner: {
    width: 7,
    height: 7,
    borderRadius: 1,
  },
  itemDesc: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: 2,
  },
  itemBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  itemPrice: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    color: colors.text,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.md,
  },
  addBtnText: {
    color: colors.white,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    marginLeft: 4,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.md,
    padding: 2,
  },
  qtyBtn: {
    width: 26,
    height: 26,
    backgroundColor: colors.white,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    color: colors.text,
    marginHorizontal: spacing.sm,
  },
  backLink: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  backLinkText: {
    color: colors.primary,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    marginLeft: 2,
  },
  cartTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    color: colors.text,
    marginBottom: spacing.md,
  },
  emptyTitle: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    color: colors.text,
    marginTop: spacing.md,
  },
  emptyDesc: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: 4,
  },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    padding: spacing.md,
  },
  cartImg: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartName: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    color: colors.text,
  },
  cartPrice: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: 2,
  },
  cartSummary: {
    marginTop: spacing.md,
    padding: spacing.lg,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  summaryLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  summaryValue: {
    fontSize: fontSize.sm,
    color: colors.text,
    fontWeight: fontWeight.semibold,
  },
  summaryTotal: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    color: colors.text,
  },
  summaryTotalValue: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.primary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.divider,
    marginVertical: spacing.sm,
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

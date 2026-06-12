import { scale, verticalScale } from '@/shared/utils/responsive';
import { Platform, StyleSheet } from 'react-native';

export const checkoutStyles = StyleSheet.create({
  // ── Screen ──
  screen: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },

  // ── Header ──
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: verticalScale(55),
    paddingHorizontal: scale(24),
    paddingBottom: verticalScale(16),
    backgroundColor: '#111',
    borderBottomLeftRadius: scale(18),
    borderBottomRightRadius: scale(18),
  },
  headerTitle: {
    fontSize: scale(20),
    fontWeight: '700',
    color: '#fff',
  },

  // ── Step indicator ──
  stepIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(32),
    paddingTop: verticalScale(20),
    paddingBottom: verticalScale(8),
    position: 'relative',
  },
  stepItem: {
    alignItems: 'center',
    zIndex: 1,
  },
  stepCircle: {
    width: scale(32),
    height: scale(32),
    borderRadius: scale(16),
    backgroundColor: '#e8e8e8',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: verticalScale(6),
  },
  stepCircleActive: {
    backgroundColor: '#f9b418',
    elevation: 4,
    shadowColor: '#f9b418',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  stepCircleDone: {
    backgroundColor: '#2e7d32',
  },
  stepNum: {
    fontSize: scale(13),
    fontWeight: '700',
    color: '#999',
  },
  stepNumActive: {
    color: '#fff',
  },
  stepLabel: {
    fontSize: scale(11),
    fontWeight: '600',
    color: '#999',
  },
  stepLabelActive: {
    color: '#b08200',
    fontWeight: '700',
  },
  stepLabelDone: {
    color: '#2e7d32',
  },
  progressTrack: {
    position: 'absolute',
    left: scale(48),
    right: scale(48),
    top: verticalScale(35),
    height: 3,
    backgroundColor: '#e8e8e8',
    borderRadius: 2,
    zIndex: 0,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#2e7d32',
    borderRadius: 2,
  },

  // ── Scroll ──
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(8),
  },
  scrollBottomSpacer: {
    height: verticalScale(20),
  },

  // ── Section ──
  section: {
    paddingTop: verticalScale(8),
  },
  sectionTitle: {
    fontSize: scale(18),
    fontWeight: '800',
    color: '#1a1a1a',
    marginBottom: verticalScale(4),
  },
  sectionSubtitle: {
    fontSize: scale(12),
    color: '#999',
    marginBottom: verticalScale(18),
  },

  // ── Input fields ──
  inputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: scale(12),
    marginBottom: verticalScale(12),
    borderWidth: 1,
    borderColor: '#eee',
    overflow: 'hidden',
  },
  inputIcon: {
    paddingLeft: scale(14),
  },
  input: {
    flex: 1,
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(14),
    fontSize: scale(14),
    color: '#1a1a1a',
  },
  rowInputs: {
    flexDirection: 'row',
    gap: scale(10),
  },
  halfInput: {
    flex: 1,
  },

  // ── Delivery note ──
  deliveryNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(8),
    backgroundColor: 'rgba(249,180,24,0.08)',
    borderRadius: scale(10),
    padding: scale(12),
    marginTop: verticalScale(6),
    borderWidth: 1,
    borderColor: 'rgba(249,180,24,0.2)',
  },
  deliveryNoteText: {
    fontSize: scale(12),
    color: '#b08200',
    fontWeight: '600',
  },

  // ── Payment options ──
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: scale(14),
    padding: scale(16),
    marginBottom: verticalScale(10),
    borderWidth: 1.5,
    borderColor: '#eee',
    gap: scale(12),
  },
  paymentOptionActive: {
    borderColor: '#f9b418',
    backgroundColor: 'rgba(249,180,24,0.05)',
  },
  radioOuter: {
    width: scale(22),
    height: scale(22),
    borderRadius: scale(11),
    borderWidth: 2,
    borderColor: '#ccc',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterActive: {
    borderColor: '#f9b418',
  },
  radioInner: {
    width: scale(12),
    height: scale(12),
    borderRadius: scale(6),
    backgroundColor: '#f9b418',
  },
  paymentIconWrap: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(10),
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  paymentTextWrap: {
    flex: 1,
  },
  paymentLabel: {
    fontSize: scale(14),
    fontWeight: '700',
    color: '#333',
  },
  paymentLabelActive: {
    color: '#b08200',
  },
  paymentSub: {
    fontSize: scale(11),
    color: '#999',
    marginTop: verticalScale(2),
  },

  // ── Card form ──
  cardForm: {
    marginTop: verticalScale(6),
  },

  // ── Secure note ──
  secureNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: scale(6),
    marginTop: verticalScale(12),
  },
  secureNoteText: {
    fontSize: scale(11),
    color: '#2e7d32',
    fontWeight: '500',
  },

  // ── Review cards ──
  reviewCard: {
    backgroundColor: '#fff',
    borderRadius: scale(14),
    padding: scale(16),
    marginBottom: verticalScale(12),
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  reviewCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(8),
    marginBottom: verticalScale(10),
  },
  reviewCardTitle: {
    fontSize: scale(14),
    fontWeight: '700',
    color: '#1a1a1a',
    flex: 1,
  },
  editLink: {
    fontSize: scale(12),
    fontWeight: '600',
    color: '#f9b418',
  },
  reviewText: {
    fontSize: scale(13),
    color: '#555',
    lineHeight: scale(20),
  },

  // ── Review items ──
  reviewItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: verticalScale(8),
    borderTopWidth: 1,
    borderTopColor: '#f5f5f5',
    gap: scale(10),
  },
  reviewItemImage: {
    width: scale(48),
    height: scale(48),
    borderRadius: scale(10),
    backgroundColor: '#f0f0f0',
  },
  reviewItemInfo: {
    flex: 1,
  },
  reviewItemTitle: {
    fontSize: scale(13),
    fontWeight: '600',
    color: '#1a1a1a',
  },
  reviewItemMeta: {
    fontSize: scale(11),
    color: '#888',
    marginTop: verticalScale(2),
  },
  reviewItemPrice: {
    fontSize: scale(13),
    fontWeight: '700',
    color: '#1a1a1a',
  },

  // ── Price summary ──
  priceSummary: {
    backgroundColor: '#fff',
    borderRadius: scale(14),
    padding: scale(16),
    marginBottom: verticalScale(12),
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: verticalScale(8),
  },
  priceLabel: {
    fontSize: scale(13),
    color: '#888',
  },
  priceValue: {
    fontSize: scale(13),
    fontWeight: '600',
    color: '#333',
  },
  discountLabel: {
    color: '#2e7d32',
  },
  discountValue: {
    color: '#2e7d32',
    fontWeight: '700',
  },
  priceDivider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginVertical: verticalScale(6),
  },
  totalLabel: {
    fontSize: scale(16),
    fontWeight: '800',
    color: '#1a1a1a',
  },
  totalValue: {
    fontSize: scale(16),
    fontWeight: '800',
    color: '#1a1a1a',
  },

  // ── Bottom bar ──
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(14),
    paddingBottom: Platform.OS === 'ios' ? verticalScale(30) : verticalScale(14),
    borderTopWidth: 1,
    borderTopColor: '#eee',
    gap: scale(10),
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
  },
  backBtn: {
    width: scale(48),
    height: scale(48),
    borderRadius: scale(14),
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f9b418',
    paddingVertical: verticalScale(16),
    borderRadius: scale(14),
    elevation: 4,
    shadowColor: '#f9b418',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  nextBtnText: {
    fontSize: scale(15),
    fontWeight: '700',
    color: '#1a1a1a',
  },
  placeOrderBtn: {
    backgroundColor: '#1a1a1a',
  },
  placeOrderBtnText: {
    color: '#f9b418',
  },

  // ── Billing toggle ──
  billingToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(10),
    backgroundColor: '#fff',
    borderRadius: scale(12),
    padding: scale(14),
    marginTop: verticalScale(8),
    marginBottom: verticalScale(4),
    borderWidth: 1,
    borderColor: '#eee',
  },
  checkbox: {
    width: scale(22),
    height: scale(22),
    borderRadius: scale(6),
    borderWidth: 2,
    borderColor: '#ccc',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxActive: {
    backgroundColor: '#f9b418',
    borderColor: '#f9b418',
  },
  billingToggleText: {
    fontSize: scale(13),
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  billingSection: {
    marginTop: verticalScale(12),
  },
  billingSectionLabel: {
    fontSize: scale(14),
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: verticalScale(10),
  },

  // ── Custom items (mixed-cart) ──
  customWarning: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: scale(10),
    backgroundColor: '#fff3e0',
    borderWidth: 1.5,
    borderColor: '#ffe0b2',
    borderRadius: scale(14),
    padding: scale(14),
    marginBottom: verticalScale(14),
  },
  customWarningTitle: {
    fontSize: scale(13),
    fontWeight: '800',
    color: '#e65100',
    marginBottom: verticalScale(3),
  },
  customWarningText: {
    fontSize: scale(12),
    color: '#bf360c',
    lineHeight: scale(18),
  },
  codDisabledNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(8),
    backgroundColor: '#fff3e0',
    borderWidth: 1,
    borderColor: '#ffe0b2',
    borderRadius: scale(10),
    padding: scale(10),
    marginBottom: verticalScale(12),
  },
  codDisabledText: {
    flex: 1,
    fontSize: scale(11),
    color: '#bf360c',
    fontWeight: '600',
    lineHeight: scale(16),
  },
  paymentOptionDisabled: {
    opacity: 0.45,
  },
  reviewItemNonRefundable: {
    fontSize: scale(10),
    fontWeight: '700',
    color: '#e65100',
    marginTop: verticalScale(2),
  },
  consentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(12),
    backgroundColor: '#fff',
    borderRadius: scale(12),
    padding: scale(14),
    marginBottom: verticalScale(12),
    borderWidth: 1.5,
    borderColor: '#eee',
  },
  consentRowActive: {
    borderColor: '#f9b418',
    backgroundColor: '#fffdf5',
  },
  consentText: {
    flex: 1,
    fontSize: scale(12),
    fontWeight: '600',
    color: '#333',
    lineHeight: scale(18),
  },

  // ── Saved addresses picker ──
  savedWrap: {
    marginBottom: verticalScale(16),
  },
  savedTitle: {
    fontSize: scale(12),
    fontWeight: '700',
    color: '#888',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
    marginBottom: verticalScale(8),
  },
  savedCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e6e6e6',
    borderRadius: scale(12),
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(12),
    marginBottom: verticalScale(8),
  },
  savedCardActive: {
    borderColor: '#f9b418',
    backgroundColor: 'rgba(249,180,24,0.06)',
  },
  savedLabel: {
    fontSize: scale(13),
    fontWeight: '800',
    color: '#1a1a1a',
  },
  savedLine: {
    fontSize: scale(11),
    color: '#888',
    marginTop: verticalScale(2),
  },

  // ── Coupon (Review step) ──
  couponInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(10),
    marginBottom: verticalScale(12),
  },
  couponInput: {
    flex: 1,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e6e6e6',
    borderRadius: scale(12),
    paddingHorizontal: scale(14),
    paddingVertical: verticalScale(12),
    fontSize: scale(13),
    color: '#1a1a1a',
  },
  couponApplyBtn: {
    backgroundColor: '#f9b418',
    paddingHorizontal: scale(22),
    paddingVertical: verticalScale(12),
    borderRadius: scale(12),
  },
  couponApplyBtnText: {
    fontSize: scale(14),
    fontWeight: '700',
    color: '#9b1917',
  },
  couponChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(10),
    backgroundColor: '#eef7ee',
    borderWidth: 1,
    borderColor: '#cfe8cf',
    borderRadius: scale(12),
    padding: scale(12),
    marginBottom: verticalScale(12),
  },
  couponChipTextWrap: {
    flex: 1,
  },
  couponChipTitle: {
    fontSize: scale(13),
    fontWeight: '800',
    color: '#2e7d32',
  },
  couponChipSub: {
    fontSize: scale(11),
    color: '#4a7a4a',
    marginTop: verticalScale(2),
  },
});

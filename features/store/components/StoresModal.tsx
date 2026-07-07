// ── Imports ────────────────────────────────────────────────────────────────
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Linking,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import MapView, { Marker } from "react-native-maps";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { Store } from "@/features/store/types";

export type { Store };

// ── Constants ──────────────────────────────────────────────────────────────
const { width: SCREEN_WIDTH } = Dimensions.get("window");

// Color palette
const GOLD     = "#f9b418";
const DARK_RED = "#9b1917";
const BLACK    = "#111";
const BG       = "#f5f5f5";
const RED      = "#C8102E";

// Store data
export const STORES: Store[] = [
  {
    id: "1",
    name: "Taraji Store Passage",
    address: "52, Avenue de Paris",
    city: "Tunis Centre",
    phone: "95321919",
    hours: "Lun–Dim  09h30 – 18h30",
    mapsUrl: "https://maps.app.goo.gl/TKiXpZd31d1Xm7Sr6",
    lat: 36.80522856535435, 
    lng: 10.180422349388698,
  },
  {
    id: "2",
    name: "Taraji Store Centre Ville",
    address: "6, Avenue de Carthage",
    city: "Tunis Centre",
    phone: "93691919",
    hours: "Lun–Dim  09h30 – 18h30",
    mapsUrl: "https://maps.app.goo.gl/LkpyCDYpUBMpz48D7",
    lat: 36.7986,
    lng: 10.1786,
  },
  {
    id: "3",
    name: "Taraji Store El Mourouj",
    address: "Rue du 20 Mars",
    city: "El Mourouj",
    phone: "94871921",
    hours: "Lun–Dim  10h00 – 19h00",
    mapsUrl: "https://maps.app.goo.gl/TTSMdMXN1fEu2uLN9",
    lat: 36.7167,
    lng: 10.2129,
  },
  {
    id: "4",
    name: "Taraji Store Menzah 5",
    address: "Avenue d'Afrique, Menzah 5",
    city: "Ariana",
    phone: "92861919",
    hours: "Lun–Dim  10h00 – 20h00",
    mapsUrl: "https://maps.app.goo.gl/a8f9t3LjVUWot7Ry8",
    lat: 36.8482,
    lng: 10.1796,
  },
  {
    id: "5",
    name: "Taraji Store Du Parc",
    address: "Avenue d'Arabie Saoudite, Montplaisir",
    city: "Tunis",
    phone: "98812219",
    hours: "Lun–Dim  09h00 – 18h30",
    mapsUrl: "https://maps.app.goo.gl/wjbV8SszGV3NviWe6",
    lat: 36.8156,
    lng: 10.1864,
  },
  {
    id: "6",
    name: "Taraji Store El Aouina",
    address: "5, Résidence Soltan",
    city: "El Aouina",
    phone: "98813319",
    hours: "Lun–Dim  10h00 – 22h00",
    mapsUrl: "https://maps.app.goo.gl/FJtnBb1oZHLKKuiL6",
    lat: 36.85260575679685,
    lng:  10.257713447545436
  },
];

// ── Sub-Components ────────────────────────────────────────────────────────
function TunisiaMap({
  stores,
  activeId,
  onSelectStore,
  mapRef,
}: {
  stores: Store[];
  activeId: string | null;
  onSelectStore: (id: string) => void;
  mapRef: any;
}) {
  return (
    <View style={{ height: 300, marginHorizontal: scale(20), borderRadius: scale(18), overflow: "hidden" }}>
      <MapView
        ref={mapRef}
        style={{ flex: 1 }}
        initialRegion={{
          latitude: 36.8065,
          longitude: 10.1815,
          latitudeDelta: 0.5,
          longitudeDelta: 0.5,
        }}
      >
        {stores.map((store) => (
          <Marker
            key={store.id}
            coordinate={{ latitude: store.lat, longitude: store.lng }}
            title={store.name}
            description={store.city}
            onPress={() => onSelectStore(store.id)}
          >
            <View style={{ backgroundColor: activeId === store.id ? GOLD : "#fff", padding: 6, borderRadius: 20, borderWidth: 2, borderColor: GOLD }}>
              <Ionicons name="location" size={16} color={activeId === store.id ? DARK_RED : GOLD} />
            </View>
          </Marker>
        ))}
      </MapView>
    </View>
  );
}

function StoreCard({ store, active, onSelect }: { store: Store; active: boolean; onSelect: () => void }) {
  const { t } = useTranslation();
  const borderAnim = useRef(new Animated.Value(active ? 1 : 0)).current;
  useEffect(() => {
    Animated.timing(borderAnim, { toValue: active ? 1 : 0, duration: 200, useNativeDriver: false }).start();
  }, [active]);

  const borderColor = borderAnim.interpolate({ inputRange: [0, 1], outputRange: ["#e8e8e8", GOLD] });
  const borderWidth = borderAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 2] });

  return (
    <TouchableOpacity onPress={onSelect} activeOpacity={0.8}>
      <Animated.View style={[storeS.card, { borderColor, borderWidth }]}>
        {active && <View style={storeS.activeBar} />}

        <View style={storeS.cardBody}>
          <View style={storeS.nameRow}>
            <View style={[storeS.cityBadge, active && { backgroundColor: GOLD + "33" }]}>
              <Text style={[storeS.cityText, active && { color: DARK_RED }]}>{store.city}</Text>
            </View>
            <Text style={[storeS.storeName, active && { color: DARK_RED }]} numberOfLines={1}>
              {store.name}
            </Text>
          </View>

          <View style={storeS.row}>
            <Ionicons name="location-outline" size={scale(13)} color={active ? GOLD : "#aaa"} />
            <Text style={storeS.rowText}>{store.address}, {store.city}</Text>
          </View>
          <View style={storeS.row}>
            <Ionicons name="time-outline" size={scale(13)} color={active ? GOLD : "#aaa"} />
            <Text style={storeS.rowText}>{store.hours}</Text>
          </View>
          <View style={storeS.row}>
            <Ionicons name="call-outline" size={scale(13)} color={active ? GOLD : "#aaa"} />
            <Text style={storeS.rowText}>{store.phone}</Text>
          </View>

          <View style={storeS.btnRow}>
            <TouchableOpacity style={storeS.callBtn} onPress={() => Linking.openURL(`tel:${store.phone}`)}>
              <Ionicons name="call" size={scale(13)} color={BLACK} />
              <Text style={storeS.callText}>{t("stores.call")}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={storeS.dirBtn} onPress={() => Linking.openURL(store.mapsUrl)}>
              <Ionicons name="navigate" size={scale(13)} color={DARK_RED} />
              <Text style={storeS.dirText}>{t("stores.getDirections")}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>
    </TouchableOpacity>
  );
}

// ── Styles ─────────────────────────────────────────────────────────────────
const storeS = StyleSheet.create({
  card: { backgroundColor: "#fff", borderRadius: scale(18), marginBottom: verticalScale(12), overflow: "hidden", elevation: 2, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 5 },
  activeBar: { height: 3, backgroundColor: GOLD },
  cardBody: { padding: scale(14) },
  nameRow: { flexDirection: "row", alignItems: "center", gap: scale(8), marginBottom: verticalScale(8), flexWrap: "wrap" },
  cityBadge: { backgroundColor: "#f0f0f0", borderRadius: scale(6), paddingHorizontal: scale(7), paddingVertical: 2 },
  cityText: { fontSize: scale(9), fontWeight: "800", color: "#888", letterSpacing: 0.4, textTransform: "uppercase" },
  storeName: { fontSize: scale(14), fontWeight: "800", color: BLACK, flex: 1 },
  row: { flexDirection: "row", alignItems: "flex-start", gap: scale(7), marginBottom: verticalScale(5) },
  rowText: { fontSize: scale(12), color: "#666", flex: 1, lineHeight: scale(17) },
  btnRow: { flexDirection: "row", gap: scale(10), marginTop: verticalScale(10) },
  callBtn: { flexDirection: "row", alignItems: "center", gap: scale(5), backgroundColor: GOLD, borderRadius: scale(10), paddingHorizontal: scale(16), paddingVertical: verticalScale(8) },
  callText: { fontSize: scale(12), fontWeight: "800", color: BLACK },
  dirBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: scale(5), borderRadius: scale(10), paddingVertical: verticalScale(8), borderWidth: 1.5, borderColor: "rgba(249,180,24,0.55)", backgroundColor: "#fff8e7" },
  dirText: { fontSize: scale(12), fontWeight: "800", color: DARK_RED },
});

const modalS = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.55)", justifyContent: "flex-end" },
  sheet: { height: "92%", backgroundColor: BG, borderTopLeftRadius: scale(28), borderTopRightRadius: scale(28), overflow: "hidden" },
  handleWrap: { alignItems: "center", paddingVertical: verticalScale(10), backgroundColor: BG },
  handle: { width: scale(36), height: 4, borderRadius: 2, backgroundColor: "#D0CCCB" },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", paddingHorizontal: scale(20), paddingBottom: verticalScale(12), borderBottomWidth: 1, borderBottomColor: "#EBEBEB" },
  eyebrow: { fontSize: scale(9), fontWeight: "800", color: GOLD, letterSpacing: 2, marginBottom: verticalScale(2) },
  title: { fontSize: scale(22), fontWeight: "900", color: BLACK, letterSpacing: -0.4 },
  subtitle: { fontSize: scale(11), color: "#aaa", marginTop: verticalScale(2) },
  closeBtn: { width: scale(32), height: scale(32), borderRadius: scale(16), backgroundColor: "#EBEBEB", alignItems: "center", justifyContent: "center", marginTop: verticalScale(4) },
  chipsRow: { paddingHorizontal: scale(20), gap: scale(8), paddingVertical: verticalScale(4) },
  chip: { paddingHorizontal: scale(12), paddingVertical: verticalScale(6), borderRadius: scale(20), backgroundColor: "#fff", borderWidth: 1, borderColor: "#e0e0e0" },
  chipActive: { backgroundColor: GOLD, borderColor: GOLD },
  chipText: { fontSize: scale(11), fontWeight: "700", color: "#777" },
  chipTextActive: { color: DARK_RED },
  cardsWrap: { paddingHorizontal: scale(20), paddingTop: verticalScale(12) },
});

// ── Main Export ────────────────────────────────────────────────────────────
export function StoresModal({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { t } = useTranslation();
  const slideAnim = useRef(new Animated.Value(700)).current;
  const [activeId, setActiveId] = useState<string | null>(STORES[0].id);
  const listRef = useRef<ScrollView>(null);
  const mapRef = useRef<MapView | null>(null);

  useEffect(() => {
    if (visible) {
      setActiveId(STORES[0].id);
      Animated.spring(slideAnim, { toValue: 0, tension: 58, friction: 14, useNativeDriver: true }).start();
    } else {
      Animated.timing(slideAnim, { toValue: 700, duration: 250, useNativeDriver: true }).start();
    }
  }, [visible]);

  const handleSelectStore = (id: string) => {
    setActiveId(id);
    const store = STORES.find((s) => s.id === id);

    if (store && mapRef.current) {
      mapRef.current.animateToRegion(
        { latitude: store.lat, longitude: store.lng, latitudeDelta: 0.2, longitudeDelta: 0.2 },
        500
      );
    }

    const idx = STORES.findIndex((s) => s.id === id);
    listRef.current?.scrollTo({ y: idx * verticalScale(180), animated: true });
  };

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <View style={modalS.overlay}>
        <TouchableOpacity style={StyleSheet.absoluteFill} onPress={onClose} activeOpacity={1} />

        <Animated.View style={[modalS.sheet, { transform: [{ translateY: slideAnim }] }]}>
          <View style={modalS.handleWrap}>
            <View style={modalS.handle} />
          </View>

          <View style={modalS.header}>
            <View>
              <Text style={modalS.eyebrow}>TARAJI STORE</Text>
              <Text style={modalS.title}>{t("stores.ourStores")}</Text>
              <Text style={modalS.subtitle}>
                {t("stores.subtitle", { count: STORES.length })}
              </Text>
            </View>
            <TouchableOpacity style={modalS.closeBtn} onPress={onClose}>
              <Ionicons name="close" size={scale(16)} color={BLACK} />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} ref={listRef}>
            <TunisiaMap stores={STORES} activeId={activeId} onSelectStore={handleSelectStore} mapRef={mapRef} />

            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={modalS.chipsRow}>
              {STORES.map((store) => (
                <TouchableOpacity
                  key={store.id}
                  style={[modalS.chip, activeId === store.id && modalS.chipActive]}
                  onPress={() => handleSelectStore(store.id)}
                >
                  <Text style={[modalS.chipText, activeId === store.id && modalS.chipTextActive]}>
                    {store.name.replace("Taraji Store ", "")}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <View style={modalS.cardsWrap}>
              {STORES.map((store) => (
                <StoreCard
                  key={store.id}
                  store={store}
                  active={activeId === store.id}
                  onSelect={() => handleSelectStore(store.id)}
                />
              ))}
            </View>

            <View style={{ height: verticalScale(40) }} />
          </ScrollView>
        </Animated.View>
      </View>
    </Modal>
  );
}

export default StoresModal;


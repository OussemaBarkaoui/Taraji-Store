import { useState } from "react";
import {
  ActivityIndicator,
  Modal,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { scale } from "@/shared/utils/responsive";
import { showAlert, showConfirm } from "@/shared/components/ConfirmDialog";
import {
  useAddresses,
  useCreateAddress,
  useDeleteAddress,
  useUpdateAddress,
} from "@/features/profile/hooks/useAddresses";
import type { Address, AddressInput } from "@/features/profile/types";
import { addressesStyles as s } from "./AddressesScreen.styles";

const EMPTY_FORM: AddressInput = {
  label: "Home",
  fullName: "",
  phone: "",
  street: "",
  city: "",
  state: "",
  postcode: "",
  isDefault: false,
};

export default function AddressesScreen() {
  const router = useRouter();
  const { data: addresses = [], isLoading, isError } = useAddresses();
  const createMut = useCreateAddress();
  const updateMut = useUpdateAddress();
  const deleteMut = useDeleteAddress();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<AddressInput>(EMPTY_FORM);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(tabs)/profile");
  };

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (a: Address) => {
    setEditingId(a._id);
    setForm({
      label: a.label ?? "",
      fullName: a.fullName,
      phone: a.phone,
      street: a.street,
      city: a.city,
      state: a.state ?? "",
      postcode: a.postcode,
      isDefault: a.isDefault,
    });
    setModalOpen(true);
  };

  const set = <K extends keyof AddressInput>(k: K, v: AddressInput[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  // Tunisian phone numbers are exactly 8 digits.
  const phoneDigits = form.phone.replace(/\D/g, "");
  const isPhoneValid = phoneDigits.length === 8;

  const handleSave = async () => {
    if (
      !form.fullName.trim() ||
      !form.street.trim() ||
      !form.city.trim() ||
      !form.postcode.trim()
    ) {
      showAlert({
        title: "Missing info",
        message: "Please fill in name, phone, street, city and postcode.",
        tone: "warning",
      });
      return;
    }
    if (!isPhoneValid) {
      showAlert({
        title: "Invalid phone number",
        message: "Phone number must be exactly 8 digits.",
        tone: "warning",
      });
      return;
    }
    const payload: AddressInput = {
      ...form,
      label: form.label?.trim() || undefined,
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      street: form.street.trim(),
      city: form.city.trim(),
      state: form.state?.trim() || undefined,
      postcode: form.postcode.trim(),
    };
    try {
      if (editingId) {
        await updateMut.mutateAsync({ id: editingId, input: payload });
      } else {
        await createMut.mutateAsync(payload);
      }
      setModalOpen(false);
    } catch {
      showAlert({
        title: "Couldn't save",
        message: "Something went wrong. Please try again.",
        tone: "warning",
      });
    }
  };

  const handleDelete = async (a: Address) => {
    const ok = await showConfirm({
      title: "Delete address",
      message: `Remove "${a.label || a.street}" from your saved addresses?`,
      confirmText: "Delete",
      tone: "danger",
    });
    if (!ok) return;
    try {
      await deleteMut.mutateAsync(a._id);
    } catch {
      showAlert({
        title: "Couldn't delete",
        message: "Something went wrong. Please try again.",
        tone: "warning",
      });
    }
  };

  const setAsDefault = async (a: Address) => {
    try {
      await updateMut.mutateAsync({
        id: a._id,
        input: {
          label: a.label,
          fullName: a.fullName,
          phone: a.phone,
          street: a.street,
          city: a.city,
          state: a.state,
          postcode: a.postcode,
          isDefault: true,
        },
      });
    } catch {
      showAlert({
        title: "Couldn't update",
        message: "Something went wrong. Please try again.",
        tone: "warning",
      });
    }
  };

  const saving = createMut.isPending || updateMut.isPending;

  return (
    <View style={s.screen}>
      <View style={s.header}>
        <TouchableOpacity style={s.backButton} onPress={handleBack}>
          <Ionicons name="chevron-back" size={scale(20)} color="#fff" />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Shipping Addresses</Text>
      </View>

      {isLoading ? (
        <View style={s.centered}>
          <ActivityIndicator size="large" color="#9b1917" />
        </View>
      ) : isError && addresses.length === 0 ? (
        <View style={s.centered}>
          <Ionicons name="cloud-offline-outline" size={scale(48)} color="#ccc" />
          <Text style={s.emptyTitle}>Couldn't load addresses</Text>
          <Text style={s.emptySub}>Check your connection and try again.</Text>
        </View>
      ) : addresses.length === 0 ? (
        <View style={s.centered}>
          <Ionicons name="location-outline" size={scale(48)} color="#ccc" />
          <Text style={s.emptyTitle}>No saved addresses</Text>
          <Text style={s.emptySub}>
            Add an address to check out faster next time.
          </Text>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={s.scroll}
          showsVerticalScrollIndicator={false}
        >
          {addresses.map((a) => (
            <View key={a._id} style={s.card}>
              <View style={s.cardTopRow}>
                <View style={s.labelChip}>
                  <Ionicons
                    name="location"
                    size={scale(15)}
                    color="#9b1917"
                  />
                  <Text style={s.labelText}>{a.label || "Address"}</Text>
                </View>
                {a.isDefault && (
                  <View style={s.defaultBadge}>
                    <Text style={s.defaultBadgeText}>Default</Text>
                  </View>
                )}
              </View>

              <Text style={s.name}>
                {a.fullName} · {a.phone}
              </Text>
              <Text style={s.line}>
                {a.street}, {a.city}
                {a.state ? `, ${a.state}` : ""} {a.postcode}
              </Text>

              <View style={s.cardActions}>
                <TouchableOpacity
                  style={s.actionBtn}
                  onPress={() => openEdit(a)}
                >
                  <Ionicons name="create-outline" size={scale(14)} color="#1a1a1a" />
                  <Text style={s.actionBtnText}>Edit</Text>
                </TouchableOpacity>

                {!a.isDefault && (
                  <TouchableOpacity
                    style={s.actionBtn}
                    onPress={() => setAsDefault(a)}
                  >
                    <Ionicons name="star-outline" size={scale(14)} color="#f9b418" />
                    <Text style={[s.actionBtnText, s.setDefaultText]}>
                      Set default
                    </Text>
                  </TouchableOpacity>
                )}

                <TouchableOpacity
                  style={s.actionBtn}
                  onPress={() => handleDelete(a)}
                >
                  <Ionicons name="trash-outline" size={scale(14)} color="#9b1917" />
                  <Text style={[s.actionBtnText, s.deleteBtnText]}>
                    Delete
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </ScrollView>
      )}

      <TouchableOpacity style={s.addBtn} onPress={openAdd} activeOpacity={0.9}>
        <Ionicons name="add" size={scale(20)} color="#9b1917" />
        <Text style={s.addBtnText}>Add address</Text>
      </TouchableOpacity>

      {/* Add / edit modal */}
      <Modal
        visible={modalOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setModalOpen(false)}
      >
        <View style={s.modalOverlay}>
          <View style={s.modalSheet}>
            <View style={s.modalHeader}>
              <Text style={s.modalTitle}>
                {editingId ? "Edit address" : "New address"}
              </Text>
              <TouchableOpacity onPress={() => setModalOpen(false)}>
                <Ionicons name="close" size={scale(24)} color="#333" />
              </TouchableOpacity>
            </View>

            <ScrollView
              style={s.modalBody}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              <Text style={s.fieldLabel}>Label (e.g. Home, Work)</Text>
              <TextInput
                style={s.input}
                value={form.label}
                onChangeText={(t) => set("label", t)}
                placeholder="Home"
                placeholderTextColor="#bbb"
              />

              <Text style={s.fieldLabel}>Full name</Text>
              <TextInput
                style={s.input}
                value={form.fullName}
                onChangeText={(t) => set("fullName", t)}
                placeholder="foulen Ben flen"
                placeholderTextColor="#bbb"
              />

              <Text style={s.fieldLabel}>Phone (8 digits)</Text>
              <TextInput
                style={[
                  s.input,
                  phoneDigits.length > 0 && !isPhoneValid && s.inputError,
                ]}
                value={form.phone}
                onChangeText={(t) =>
                  set("phone", t.replace(/\D/g, "").slice(0, 8))
                }
                placeholder="11000000"
                placeholderTextColor="#bbb"
                keyboardType="number-pad"
                maxLength={8}
              />
              {phoneDigits.length > 0 && !isPhoneValid ? (
                <Text style={s.fieldError}>
                  Phone must be exactly 8 digits ({phoneDigits.length}/8)
                </Text>
              ) : null}

              <Text style={s.fieldLabel}>Street</Text>
              <TextInput
                style={s.input}
                value={form.street}
                onChangeText={(t) => set("street", t)}
                placeholder="Rue de Carthage"
                placeholderTextColor="#bbb"
              />

              <View style={s.rowFields}>
                <View style={s.flex1}>
                  <Text style={s.fieldLabel}>City</Text>
                  <TextInput
                    style={s.input}
                    value={form.city}
                    onChangeText={(t) => set("city", t)}
                    placeholder="tunis"
                    placeholderTextColor="#bbb"
                  />
                </View>
                <View style={s.flex1}>
                  <Text style={s.fieldLabel}>Postcode</Text>
                  <TextInput
                    style={s.input}
                    value={form.postcode}
                    onChangeText={(t) => set("postcode", t)}
                    placeholder="1220"
                    placeholderTextColor="#bbb"
                    keyboardType="number-pad"
                  />
                </View>
              </View>

              <Text style={s.fieldLabel}>State / Region (optional)</Text>
              <TextInput
                style={s.input}
                value={form.state}
                onChangeText={(t) => set("state", t)}
                placeholder="tunis"
                placeholderTextColor="#bbb"
              />

              <TouchableOpacity
                style={s.defaultToggle}
                activeOpacity={0.7}
                onPress={() => set("isDefault", !form.isDefault)}
              >
                <Text style={s.toggleLabel}>Set as default address</Text>
                <View
                  style={[s.switch, form.isDefault && s.switchOn]}
                >
                  <View
                    style={[
                      s.switchThumb,
                      form.isDefault && s.switchThumbOn,
                    ]}
                  />
                </View>
              </TouchableOpacity>

              {/* Button stays tappable even when invalid — pressing it
                  surfaces the exact reason via an alert, so the user is
                  never left wondering why nothing happens. */}
              <TouchableOpacity
                style={[s.saveBtn, saving && s.saveBtnDisabled]}
                onPress={handleSave}
                disabled={saving}
              >
                <Text style={s.saveBtnText}>
                  {saving ? "Saving…" : editingId ? "Update" : "Save address"}
                </Text>
              </TouchableOpacity>

              <View style={{ height: scale(30) }} />
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

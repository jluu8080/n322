import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Image as Photo,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import Screen from "../../components/Screen";
import { useWishlist } from "../../contexts/WishlistContext";
import { getLocation, takePhoto } from "../../services/camera";

export default function AddItem() {
  //Item Name
  const [name, setName] = useState("");

  //Taking a picture
  const [photoUri, setPhotoUri] = useState(null);

  //Photo-Notes
  const [photoNotes, setPhotoNotes] = useState("");

  //Location
  const [locationName, setLocationName] = useState("");
  const [longitude, setLongitude] = useState(0);
  const [latitude, setLatitude] = useState(0);

  //Quantity
  const [quantity, setQuantity] = useState("");

  //Price
  const [price, setPrice] = useState("");

  //Adding an item
  const { addItem } = useWishlist();
  const [saving, setSaving] = useState(false);

  const handlePhoto = async () => {
    const uri = await takePhoto();
    if (!uri) return;

    setPhotoUri(uri);

    const loc = await getLocation();
    if (!loc) return;
    setLatitude(loc.latitude);
    setLongitude(loc.longitude);
  };

  const handleSave = async () => {
    if (!name.trim()) {
      return Alert.alert("Missing Name", "Give the item a name.");
    }

    //Error-handling for Price & Quantity might not be needed
    const priceNum = Number(price);
    const qtyNum = Number(quantity || 1);

    if (isNaN(priceNum) || priceNum < 0) {
      return Alert.alert("Invalid Price", "Enter a number, like 19.99.");
    }
    if (!Number.isInteger(qtyNum) || qtyNum < 1) {
      return Alert.alert(
        "Invalid Quantity",
        "Enter a whole number, 1 or more.",
      );
    }

    try {
      setSaving(true);
      await addItem({
        name,
        price: Number(price),
        quantity: Number(quantity || 1),
        photoUri,
        photoNotes,
        locationName,
        longitude,
        latitude,
        inCart: false,
      });
      router.back();
    } catch (err) {
      Alert.alert("Unable to add Item", err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Screen style={styles.screen}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? undefined : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          automaticallyAdjustKeyboardInsets
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTxt}>Adding an Item</Text>
            <Pressable
              style={styles.closeBtn}
              onPress={() => router.back()}
              hitSlop={10}
            >
              <Text style={styles.closeTxt}>✕</Text>
            </Pressable>
          </View>

          {/* Item Inputs */}
          <View style={styles.form}>
            {/* Photo */}
            <View style={styles.field}>
              <Text style={styles.label}>Photo</Text>

              {photoUri ? (
                <Photo
                  source={{ uri: photoUri }}
                  style={styles.photo}
                  resizeMode="contain"
                />
              ) : (
                <View style={[styles.photo, styles.photoPlaceholder]}>
                  <Text style={styles.placeholderTxt}>No photo yet</Text>
                </View>
              )}

              <Pressable
                style={({ pressed }) => [
                  styles.secondaryBtn,
                  pressed && styles.pressed,
                ]}
                disabled={saving}
                onPress={handlePhoto}
              >
                <Text style={styles.secondaryBtnTxt}>
                  {photoUri ? "Retake Photo" : "Take Photo"}
                </Text>
              </Pressable>
            </View>

            {/* Photo Notes */}
            <View style={styles.field}>
              <Text style={styles.label}>Notes</Text>
              <TextInput
                style={[styles.input, styles.multiline]}
                placeholder="Photo Notes (Ex. Laptop, I've wanted for years!!)"
                placeholderTextColor="#999"
                value={photoNotes}
                multiline
                onChangeText={setPhotoNotes}
              />
            </View>

            {/* Name */}
            <View style={styles.field}>
              <Text style={styles.label}>Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Item's Name (Ex. Laptop)"
                placeholderTextColor="#999"
                value={name}
                onChangeText={setName}
              />
            </View>

            {/* Location */}
            <View style={styles.field}>
              <Text style={styles.label}>Location Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Location Name (Ex. Costco)"
                placeholderTextColor="#999"
                value={locationName}
                onChangeText={setLocationName}
              />
            </View>

            {/* Quantity & Price */}
            <View style={styles.row}>
              <View style={[styles.field, styles.flex1]}>
                <Text style={styles.label}>Quantity</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Ex. 2"
                  placeholderTextColor="#999"
                  value={quantity}
                  onChangeText={setQuantity}
                  keyboardType="number-pad"
                />
              </View>

              <View style={[styles.field, styles.flex1]}>
                <Text style={styles.label}>Price</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Ex. 19.99"
                  placeholderTextColor="#999"
                  value={price}
                  onChangeText={setPrice}
                  keyboardType="decimal-pad"
                />
              </View>
            </View>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.primaryBtn,
              (pressed || saving) && styles.pressed,
            ]}
            disabled={saving}
            onPress={handleSave}
          >
            {saving ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.primaryBtnTxt}>Add Item</Text>
            )}
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: {
    gap: 20,
    backgroundColor: "#eaf4fd",
    width: "100%",
    maxWidth: 500,
    alignSelf: "center",
  },

  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerTxt: {
    fontFamily: "Inter",
    fontSize: 26,
    fontWeight: "bold",
    color: "#1d4f87",
  },

  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#c7e1fa",
    justifyContent: "center",
    alignItems: "center",
  },

  closeTxt: {
    fontFamily: "Inter",
    fontSize: 16,
    fontWeight: "600",
    color: "#1d4f87",
  },

  // Form
  form: {
    gap: 16,
  },

  field: {
    gap: 6,
  },

  row: {
    flexDirection: "row",
    gap: 12,
  },

  flex1: {
    flex: 1,
  },

  label: {
    fontFamily: "Inter",
    fontSize: 14,
    fontWeight: "600",
    color: "#1d4f87",
  },

  hint: {
    fontFamily: "Inter",
    fontSize: 12,
    color: "#7a8ca3",
  },

  // Inputs
  input: {
    fontFamily: "Inter",
    backgroundColor: "#f7fbff",
    borderWidth: 1,
    borderColor: "#c7e1fa",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: "#1d4f87",
  },

  multiline: {
    minHeight: 80,
    textAlignVertical: "top",
  },

  // Photo
  photo: {
    width: "100%",
    height: 220,
    borderRadius: 16,
    overflow: "hidden",
  },

  photoPlaceholder: {
    backgroundColor: "#fff",
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "#c7e1fa",
    justifyContent: "center",
    alignItems: "center",
  },

  placeholderTxt: {
    fontFamily: "Inter",
    color: "#7a8ca3",
  },

  // Buttons
  secondaryBtn: {
    alignSelf: "flex-start",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#4d98e5",
    backgroundColor: "#fff",
  },

  secondaryBtnTxt: {
    fontFamily: "Inter",
    color: "#4d98e5",
    fontWeight: "600",
  },

  primaryBtn: {
    backgroundColor: "#4d98e5",
    paddingVertical: 14,
    borderRadius: 15,
    alignItems: "center",
    marginTop: 8,

    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },

  primaryBtnTxt: {
    fontFamily: "Inter",
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },

  pressed: {
    opacity: 0.7,
  },
  scroll: {
    gap: 20,
    paddingBottom: 40,
  },
});

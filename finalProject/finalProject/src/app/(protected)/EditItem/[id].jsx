import { router } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Alert, Image as Photo, Pressable, StyleSheet, Text, TextInput, View,
KeyboardAvoidingView, Platform, ScrollView,
} from "react-native";
import { useWishlist } from "../../../contexts/WishlistContext";
import Screen from "../../../components/Screen";
import { takePhoto, getLocation } from "../../../services/camera";
import { useLocalSearchParams } from "expo-router";

export default function EditItem()
{
    //Saving
    const { items, updateItem } = useWishlist();
    const { id } = useLocalSearchParams();
    const item = items.find((i) => i.id === id);

    //Item Name
    const [name, setName] = useState(item?.name ?? "");
    
    //Taking a picture
    const [photoUri, setPhotoUri] = useState(item?.photoUri ?? null);

    //Photo-Notes
    const [photoNotes, setPhotoNotes] = useState(item?.photoNotes ?? "");

    //Location
    const [locationName, setLocationName] = useState(item?.locationName ?? "");
    const [longitude, setLongitude] =  useState(item?.longitude ?? 0);
    const [latitude, setLatitude] = useState(item?.latitude ?? 0);
    
    //Quantity
    const [quantity, setQuantity] = useState(String(item?.quantity ?? ""));

    //Price
    const [price, setPrice] = useState(String(item?.price ?? ""));

    //Loading
    const [saving, setSaving] = useState(false);


    const handlePhoto = async() =>
    {
        const uri = await takePhoto();
        if(!uri) return;

        setPhotoUri(uri);

        const loc = await getLocation();
        if (!loc) return;
        setLatitude(loc.latitude);
        setLongitude(loc.longitude);
    }

    const handleSave = async () =>
    {
        if(!name.trim())
        {
            return Alert.alert("Missing Name", "Give the item a name.");
        }

        //Error-handling for Price & Quantity might not be needed
        const priceNum = Number(price);
        const qtyNum = Number(quantity || 1);

        if (isNaN(priceNum) || priceNum < 0)
        {
            return Alert.alert("Invalid Price", "Enter a number, like 19.99.");
        }
        if (!Number.isInteger(qtyNum) || qtyNum < 1)
        {
            return Alert.alert("Invalid Quantity", "Enter a whole number, 1 or more.");
        }

        try
        {
            setSaving(true);
            await updateItem(id, {
                name,
                price: Number(price),
                quantity: Number(quantity || 1),
                photoUri,
                photoNotes,
                locationName,
                longitude,
                latitude,
            })
            router.back();
        }
        catch(err)
        {
            Alert.alert("Unable to update Item", err.message);
        }
        finally
        {
            setSaving(false);
        }
    }

   if (!item)
    {
        return (
            <Screen>
                <Text>Item not found</Text>
            </Screen>
        );
    }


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
                        <Text style={styles.headerTxt}>Edit Item</Text>
                        <Pressable style={styles.closeBtn} onPress={() => router.back()} hitSlop={10}>
                            <Text style={styles.closeTxt}>✕</Text>
                        </Pressable>
                    </View>

                    {/* Item Inputs */}
                    <View style={styles.form}>

                    {/* Photo */}
                    <View style={styles.field}>
                        <Text style={styles.label}>Photo</Text>

                        {photoUri
                            ? <Photo source={{ uri: photoUri }} style={styles.photo} resizeMode="contain" />
                            : (
                                <View style={[styles.photo, styles.photoPlaceholder]}>
                                    <Text style={styles.placeholderTxt}>No photo yet</Text>
                                </View>
                            )
                        }

                        <Pressable
                            style={({ pressed }) => [styles.secondaryBtn, pressed && styles.pressed]}
                            disabled={saving}
                            onPress={handlePhoto}
                        >
                            <Text style={styles.secondaryBtnTxt}>{photoUri ? "Retake Photo" : "Take Photo"}</Text>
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
                        style={({ pressed }) => [styles.primaryBtn, (pressed || saving) && styles.pressed]}
                        disabled={saving}
                        onPress={handleSave}
                    >
                        {saving ? <ActivityIndicator color="#fff" /> : <Text style={styles.primaryBtnTxt}>Update Item</Text>}
                    </Pressable>
                    </ScrollView>
                </KeyboardAvoidingView>
        </Screen>
    );
}

const styles = StyleSheet.create({
    screen:
    {
        gap: 20,
        backgroundColor: "#eaf4fd",
        width: "100%",
        maxWidth: 500,
        alignSelf: "center",
    },


    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    headerTxt: {
        fontSize: 24,
        fontWeight: "700",
        color: "#222",
    },
    closeBtn: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: "#e4e6ef",
        justifyContent: "center",
        alignItems: "center",
    },
    closeTxt: {
        fontSize: 16,
        fontWeight: "600",
        color: "#444",
    },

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
        fontSize: 14,
        fontWeight: "600",
        color: "#444",
    },
    hint: {
        fontSize: 12,
        color: "#777",
    },

    input: {
        backgroundColor: "#fff",
        borderWidth: 1,
        borderColor: "#d5d8e3",
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 16,
        color: "#222",
    },
    multiline: {
        minHeight: 80,
        textAlignVertical: "top",
    },

    photo:
    {
        flex: 0,
        width: "100%",
        height: 220,
        borderRadius: 16,
        overflow: "hidden",
    },
    photoPlaceholder: {
        backgroundColor: "#e4e6ef",
        borderWidth: 1,
        borderStyle: "dashed",
        borderColor: "#b8bccb",
        justifyContent: "center",
        alignItems: "center",
    },
    placeholderTxt: {
        color: "#888",
    },

    secondaryBtn: {
        alignSelf: "flex-start",
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#4a6cf7",
    },
    secondaryBtnTxt: {
        color: "#4a6cf7",
        fontWeight: "600",
    },

    primaryBtn: {
        backgroundColor: "#4a6cf7",
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: "center",
        marginTop: 8,
    },
    primaryBtnTxt: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "700",
    },
    pressed: {
        opacity: 0.7,
    },
    scroll:
    {
        gap: 20,
        paddingBottom: 40,
    },
});

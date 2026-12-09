import { router } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function Item({ item, onToggleCart, onDelete })
{
    const imgSource = item.photoUri && !item.photoUri.startsWith("blob:")
        ? { uri: item.photoUri }
        : require("../../assets/images/random-image.webp");

    const coords = item.latitude && item.longitude
        ? `${Number(item.latitude).toFixed(5)}, ${Number(item.longitude).toFixed(5)}`
        : "None";

    return (
    <View style={styles.itemCard}>
        <Image source={imgSource} style={styles.itemImg} />

        <View style={styles.body}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>${Number(item.price || 0).toFixed(2)}</Text>

            <View style={styles.itemInfo}>
                <View style={styles.field}>
                    <Text style={styles.label}>Location</Text>
                    <Text style={styles.value}>{item.locationName || "None"}</Text>
                </View>
                <View style={styles.field}>
                    <Text style={styles.label}>Coordinates</Text>
                    <Text style={styles.value}>{coords}</Text>
                </View>
                <View style={styles.field}>
                    <Text style={styles.label}>Quantity</Text>
                    <Text style={styles.value}>{item.quantity}</Text>
                </View>
                <View style={styles.field}>
                    <Text style={styles.label}>Notes</Text>
                    <Text style={styles.value}>{item.photoNotes || "No notes"}</Text>
                </View>
            </View>

            <View style={styles.itemBtnContainer}>
                <Pressable
                    style={[styles.itemBtn, item.inCart ? styles.cartOn : styles.cartOff]}
                    onPress={() => onToggleCart?.(item)}
                >
                    <Text style={[styles.btnText, styles.whiteText]}>
                        {item.inCart ? "Remove from Cart" : "Add to Cart"}
                    </Text>
                </Pressable>

                <Pressable
                    style={[styles.itemBtn, styles.editBtn]}
                    onPress={() => router.push(`/EditItem/${item.id}`)}
                >
                    <Text style={styles.btnText}>Edit</Text>
                </Pressable>

                <Pressable
                    style={[styles.itemBtn, styles.deleteBtn]}
                    onPress={() => onDelete?.(item.id)}
                >
                    <Text style={[styles.btnText, styles.whiteText]}>Delete</Text>
                </Pressable>
            </View>
        </View>
    </View>);
}

const styles = StyleSheet.create({
    itemCard:
    {
        width: "100%",
        backgroundColor: "#fff",
        borderRadius: 20,
        overflow: "hidden",
        marginBottom: 16,

        shadowColor: "#000",
        shadowOpacity: 0.15,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 3 },
        elevation: 4,
    },

    itemImg:
    {
        width: "100%",
        height: 180,
        resizeMode: "contain",
        backgroundColor: "#f7fbff",
    },

    body:
    {
        padding: 16,
        gap: 10,
    },

    // Text
    name:
    {
        fontFamily: "Inter",
        fontSize: 20,
        fontWeight: "bold",
        color: "#1d4f87",
    },

    price:
    {
        fontFamily: "Inter",
        fontSize: 18,
        fontWeight: "600",
        color: "#4d98e5",
    },

    label:
    {
        fontFamily: "Inter",
        fontSize: 12,
        color: "#7a8ca3",
    },

    value:
    {
        fontFamily: "Inter",
        fontSize: 14,
        color: "#1d4f87",
    },

    // Info Grid
    itemInfo:
    {
        flexDirection: "row",
        flexWrap: "wrap",
        rowGap: 10,
    },

    field:
    {
        width: "50%",
        paddingRight: 8,
    },

    // Buttons
    itemBtnContainer:
    {
        flexDirection: "row",
        gap: 8,
        marginTop: 6,
    },

    itemBtn:
    {
        flex: 1,
        paddingVertical: 10,
        borderRadius: 12,
        alignItems: "center",
    },

    cartOff:
    {
        backgroundColor: "#4d98e5",
    },

    cartOn:
    {
        backgroundColor: "#1d4f87",
    },

    editBtn:
    {
        backgroundColor: "#c7e1fa",
    },

    deleteBtn:
    {
        backgroundColor: "#e5534b",
    },

    btnText:
    {
        fontFamily: "Inter",
        fontSize: 13,
        fontWeight: "600",
        color: "#1d4f87",
        textAlign: "center",
    },

    whiteText:
    {
        color: "#fff",
    },
});
import { ActivityIndicator, Alert, FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";
import Screen from "../../components/Screen";
import Item from "../../components/item";
import { useAuth } from "../../contexts/AuthContext";
import { useState } from "react";
import { router } from "expo-router";
import { useWishlist } from "../../contexts/WishlistContext";
import { Platform } from "react-native";

export default function WishList() {

  const { items, loading, cartCount, subtotal, total, toggleCart, deleteItem, clearAll } = useWishlist();

  const { logOut } = useAuth();
  const [busy, setBusy] = useState(false);

  const confirmClear = () =>
  {
    if (Platform.OS === "web")
    {
      if (window.confirm("Clear all? This deletes every item.")) clearAll();
      return;
    }
    Alert.alert("Clear all?", "This deletes every item.", [
      { text: "Cancel", style: "cancel" },
      { text: "Clear", style: "destructive", onPress: clearAll },
    ]);
  };

  const handleSignOut = async () =>
  {
      try
      {
          setBusy(true);
          await logOut();
          router.replace("/");
      }
      catch (err)
      {
          Alert.alert("Sign Out failed...", err.message);
      }
      finally
      {
          setBusy(false);
      }
  };

  return (
      <Screen>
          <View style={styles.page}>
              {/* Header */}
              <View style={styles.headerRow}>
                  <Text style={styles.headerTxt}>Wishlist</Text>

                  <Pressable style={styles.signOutBtn} disabled={busy} onPress={handleSignOut}>
                      {busy
                          ? <ActivityIndicator color="#1d4f87" />
                          : <Text style={styles.signOutTxt}>Sign Out</Text>}
                  </Pressable>
              </View>

              {/* Buttons */}
              <View style={styles.toolbar}>
                  <Pressable style={[styles.btn, styles.clearBtn]} onPress={confirmClear}>
                      <Text style={[styles.btnText, styles.whiteText]}>Clear All</Text>
                  </Pressable>

                  <Pressable style={[styles.btn, styles.addBtn]} onPress={() => router.push("/AddItem")}>
                      <Text style={[styles.btnText, styles.whiteText]}>+ Add Item</Text>
                  </Pressable>
              </View>

              {/* Cart */}
              <View style={styles.cartBar}>
                  <View style={styles.cartIconWrap}>
                      <Image
                          style={styles.cartIcon}
                          source={require("../../../assets/icons/grocery-store.png")}
                      />
                      <Text style={styles.itemCount}>{cartCount}</Text>
                  </View>

                  <View style={styles.totals}>
                      <Text style={styles.subtotal}>Subtotal: ${subtotal.toFixed(2)}</Text>
                      <Text style={styles.total}>Total: ${total.toFixed(2)}</Text>
                  </View>
              </View>

              {/* Items */}
              {loading
                  ? <ActivityIndicator size="large" color="#4d98e5" style={styles.loader} />
                  : (
                      <FlatList
                          data={items}
                          keyExtractor={(item) => item.id}
                          contentContainerStyle={styles.list}
                          ListEmptyComponent={<Text style={styles.empty}>No items yet</Text>}
                          renderItem={({ item }) => (
                              <Item
                                  item={item}
                                  onToggleCart={toggleCart}
                                  onDelete={deleteItem}
                              />
                          )}
                      />
                  )}
          </View>
      </Screen>
  );
}

const styles = StyleSheet.create({
    page:
    {
        flex: 1,
        padding: 16,
        backgroundColor: "#eaf4fd",
    },

    // Header
    headerRow:
    {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 14,
    },

    headerTxt:
    {
        fontFamily: "Inter",
        fontSize: 30,
        fontWeight: "bold",
        color: "#1d4f87",
    },

    signOutBtn:
    {
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#1d4f87",
    },

    signOutTxt:
    {
        fontFamily: "Inter",
        color: "#1d4f87",
        fontWeight: "600",
    },

    // Buttons
    toolbar:
    {
        flexDirection: "row",
        gap: 10,
        marginBottom: 14,
    },

    btn:
    {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 15,
        alignItems: "center",
    },

    clearBtn:
    {
        backgroundColor: "#e5534b",
    },

    addBtn:
    {
        backgroundColor: "#4d98e5",
    },

    btnText:
    {
        fontFamily: "Inter",
        fontSize: 16,
        fontWeight: "600",
    },

    whiteText:
    {
        color: "#fff",
    },

    // Cart
    cartBar:
    {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "#fff",
        padding: 14,
        borderRadius: 16,
        marginBottom: 16,

        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
    },

    cartIconWrap:
    {
        width: 40,
        height: 40,
        justifyContent: "center",
    },

    cartIcon:
    {
        width: 32,
        height: 32,
    },

    itemCount:
    {
        position: "absolute",
        top: -6,
        right: -4,
        minWidth: 22,
        height: 22,
        borderRadius: 11,
        backgroundColor: "#e5534b",
        color: "#fff",
        fontFamily: "Inter",
        fontSize: 12,
        textAlign: "center",
        lineHeight: 22,
        overflow: "hidden",
    },

    totals:
    {
        alignItems: "flex-end",
    },

    subtotal:
    {
        fontFamily: "Inter",
        color: "#7a8ca3",
    },

    total:
    {
        fontFamily: "Inter",
        fontSize: 18,
        fontWeight: "bold",
        color: "#1d4f87",
    },

    // List
    list:
    {
        paddingBottom: 30,
    },

    loader:
    {
        marginTop: 40,
    },

    empty:
    {
        fontFamily: "Inter",
        textAlign: "center",
        color: "#7a8ca3",
        marginTop: 40,
    },
});
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import Screen from "../../components/Screen";
import ImageBackground from "../../components/ImageBackground";
import { router } from "expo-router";


export default function PublicScreen()
{

    return(
        <Screen>
            <ImageBackground
                source={require("../../../assets/images/bg-productivity-desktop.png")}
            >
                <View style={styles.mainScreen}>
                    {/* Greeting View */}
                    <View style={styles.greeting}>
                        <Image
                            source={require("../../../assets/icons/wishListIcon.png")}
                            style={styles.wishlistIcon}
                        />
                        <Text style={styles.title}>Welcome to the Wishlist</Text>
                    </View>

                    {/* Menu Buttons */}
                    <View style={styles.menuBtnsContainer}>
                        {/* Sign in */}
                        <Pressable
                            style={[styles.btn, styles.signInBtn]}
                            onPress={() => router.push("/SignIn")}
                        >
                            <Text style={styles.btnText}>Sign In</Text>
                        </Pressable>

                        {/* Create an Account */}
                        <Pressable
                            style={[styles.btn, styles.createAccBtn]}
                            onPress={() => router.push("/CreateAccount")}
                        >
                            <Text style={[styles.btnText, styles.createAccText]}>Create an Account</Text>
                        </Pressable>
                    </View>
                </View>
            </ImageBackground>
        </Screen>
    )
}

const styles = StyleSheet.create({
    mainScreen: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 24,
    },
    greeting: {
        alignItems: "center",
        marginBottom: 40,
        backgroundColor: "rgba(255,255,255,0.85)",
        padding: 24,
        borderRadius: 20,
    },
    wishlistIcon: {
        width: 110,
        height: 110,
        marginBottom: 12,
    },
    title: {
        fontFamily: "Inter",
        fontSize: 26,
        fontWeight: "bold",
        color: "#1d4f87",
        textAlign: "center",
    },
    menuBtnsContainer: {
        width: 260,
        gap: 16,
    },
    btn: {
        paddingVertical: 14,
        borderRadius: 15,
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
        elevation: 3,
    },
    btnText: {
        fontFamily: "Inter",
        textAlign: "center",
        fontSize: 18,
        fontWeight: "600",
        color: "#1d4f87",
    },
    signInBtn: { backgroundColor: "#c7e1fa" },
    createAccBtn: { backgroundColor: "#4d98e5" },
    createAccText: { color: "#fff" },
});
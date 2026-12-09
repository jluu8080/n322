import { useState } from "react";
import { ActivityIndicator, Alert, Pressable, Text, TextInput, View, StyleSheet } from "react-native";
import Screen from "../../components/Screen";
import { router } from "expo-router";
import { useAuth } from "../../contexts/AuthContext";

export default function SignIn()
{
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);


    const handleSignIn = async() => 
    {
        if(!email || !password)
        {
            Alert.alert("Missing Info", "Please enter your email & password");
            return
        }

        try 
        {
            setBusy(true);
            await signIn(email.trim(), password);
            // router.replace("/wishlist");
        }
        catch (err) 
        {
            Alert.alert("Sign In failed", err.message);
        }
        finally
        {
            setBusy(false);
        }
    }

    return(
        <Screen>
            <View style={styles.container}>
                <View style={styles.card}>
                    <Text style={styles.title}>Sign In</Text>

                    <TextInput
                        style={styles.inputField}
                        placeholder="Email"
                        placeholderTextColor="#7a8ca3"
                        autoCapitalize="none"
                        keyboardType="email-address"
                        onChangeText={setEmail}
                        value={email}
                    />

                    <TextInput
                        style={styles.inputField}
                        placeholder="Password"
                        placeholderTextColor="#7a8ca3"
                        secureTextEntry
                        onChangeText={setPassword}
                        value={password}
                    />

                    <Pressable
                        style={[styles.btn, styles.primaryBtn, busy && styles.disabled]}
                        disabled={busy}
                        onPress={handleSignIn}
                    >
                        {busy
                            ? <ActivityIndicator color="#fff" />
                            : <Text style={[styles.btnText, styles.primaryText]}>Sign In</Text>}
                    </Pressable>

                    <Pressable onPress={() => router.push("/CreateAccount")}>
                        <Text style={styles.link}>Need an account? Let's create one!</Text>
                    </Pressable>
                </View>
            </View>
        </Screen>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 24,
        backgroundColor: "#eaf4fd",
    },
    card: {
        width: "100%",
        maxWidth: 360,
        backgroundColor: "#fff",
        padding: 24,
        borderRadius: 20,
        gap: 14,
        shadowColor: "#000",
        shadowOpacity: 0.15,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 3 },
        elevation: 4,
    },
    title: {
        fontFamily: "Inter",
        fontSize: 26,
        fontWeight: "bold",
        color: "#1d4f87",
        textAlign: "center",
        marginBottom: 6,
    },
    inputField: {
        fontFamily: "Inter",
        fontSize: 16,
        paddingVertical: 12,
        paddingHorizontal: 14,
        borderWidth: 1,
        borderColor: "#c7e1fa",
        borderRadius: 12,
        backgroundColor: "#f7fbff",
        color: "#1d4f87",
    },
    btn: {
        paddingVertical: 14,
        borderRadius: 15,
        alignItems: "center",
    },
    primaryBtn: { backgroundColor: "#4d98e5" },
    disabled: { opacity: 0.6 },
    btnText: {
        fontFamily: "Inter",
        fontSize: 18,
        fontWeight: "600",
    },
    primaryText: { color: "#fff" },
    link: {
        fontFamily: "Inter",
        color: "#4d98e5",
        textAlign: "center",
        marginTop: 4,
    },
});
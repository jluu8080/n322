import { useState } from "react";
import { ActivityIndicator, Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import Screen from "../../components/Screen";
import { router } from "expo-router";
import { useAuth } from "../../contexts/AuthContext";

export default function signIn()
{
  const { createAccount } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const [busy, setBusy] = useState(false);


    const handleSignUp = async() => 
    {
        if(!email || !password)
        {
            Alert.alert("Missing Info", "Please enter your email & password");
            return;
        }

        if(password !== confirm)
        {
            Alert.alert("Passwords don't match", "Please re-enter them");
            return;
        }

        try 
        {
            setBusy(true);
            await createAccount(email.trim(), password);
            router.replace("/Wishlist");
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
                    <Text style={styles.title}>Create Account</Text>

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

                    <TextInput
                        style={styles.inputField}
                        placeholder="Re-enter Password"
                        placeholderTextColor="#7a8ca3"
                        secureTextEntry
                        onChangeText={setConfirm}
                        value={confirm}
                    />

                    <Pressable
                        style={[styles.btn, styles.primaryBtn, busy && styles.disabled]}
                        disabled={busy}
                        onPress={handleSignUp}
                    >
                        {busy
                            ? <ActivityIndicator color="#fff" />
                            : <Text style={[styles.btnText, styles.primaryText]}>Create Account</Text>}
                    </Pressable>

                    <Pressable onPress={() => router.replace("/SignIn")}>
                        <Text style={styles.link}>Already have an account? Sign in</Text>
                    </Pressable>
                </View>
            </View>
        </Screen>
    )
}

const styles = StyleSheet.create({
    container:
    {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 24,
        backgroundColor: "#eaf4fd",
    },

    card:
    {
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

    // Text
    title:
    {
        fontFamily: "Inter",
        fontSize: 26,
        fontWeight: "bold",
        color: "#1d4f87",
        textAlign: "center",
        marginBottom: 6,
    },

    link:
    {
        fontFamily: "Inter",
        color: "#4d98e5",
        textAlign: "center",
        marginTop: 4,
    },

    // Inputs
    inputField:
    {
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

    // Buttons
    btn:
    {
        paddingVertical: 14,
        borderRadius: 15,
        alignItems: "center",
    },

    primaryBtn:
    {
        backgroundColor: "#4d98e5",
    },

    disabled:
    {
        opacity: 0.6,
    },

    btnText:
    {
        fontFamily: "Inter",
        fontSize: 18,
        fontWeight: "600",
    },

    primaryText:
    {
        color: "#fff",
    },
});
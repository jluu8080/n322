import { Alert, Platform } from "react-native";
import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import { File, Paths } from "expo-file-system";

// copy photo out of the temp cache so it isn't deleted
const savePhotoLocally = (tempUri) =>
{
  if (Platform.OS === "web") return tempUri;   // no file system on web
  const source = new File(tempUri);
  const dest = new File(Paths.document, `${Date.now()}.jpg`);
  source.copy(dest);
  return dest.uri;
};


export const takePhoto = async () =>
{
  const { status } = await ImagePicker.requestCameraPermissionsAsync();
  if (status !== "granted")
  {
    Alert.alert("Camera blocked", "Enable camera access in Settings to add a photo.");
    return null;
  }

  const result = await ImagePicker.launchCameraAsync({ quality: 0.7, allowsEditing: true });
  if (result.canceled) return null;

  return savePhotoLocally(result.assets[0].uri);
};

export const getLocation = async () =>
{
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== "granted")
  {
    Alert.alert("Location blocked", "Item will save without a location.");
    return null;
  }

  const pos = await Location.getCurrentPositionAsync({});
  const { latitude, longitude } = pos.coords;

  let locationName = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
  try
  {
    const [place] = await Location.reverseGeocodeAsync({ latitude, longitude });
    if (place) locationName = `${place.streetNumber ?? ""} ${place.street ?? ""}, ${place.city ?? ""}`.trim();
  }
  catch { /* keep the coords as the name */ }

  return { latitude, longitude, locationName };
};
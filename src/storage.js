import AsyncStorage from "@react-native-async-storage/async-storage";
const KEY = "TRAIL_COMPASS_PINS_V1";

// TODO: Load the saved pins
export async function loadPins() {
  try {
    const getPins=await AsyncStorage.getItem(KEY)
    if (getPins!==null){
      return JSON.parse(getPins)
      
    }
    return []
  } catch(err) {
    return [];
  }
}

// TODO: Save the pins locally
export async function savePins(pins) {
  try {
    await AsyncStorage.setItem(KEY,JSON.stringify(pins))
  } catch(err) {
    console.log("error")

  }
}

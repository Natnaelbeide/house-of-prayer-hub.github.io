import * as WebBrowser from "expo-web-browser";
import { Linking } from "react-native";

/** Opens a page of the church website, or any web page, inside the app. */
export function openPage(url: string) {
  WebBrowser.openBrowserAsync(url).catch(() => {
    Linking.openURL(url).catch(() => {});
  });
}

/** Hands a link to the app that owns it: maps, mail, YouTube. */
export function openExternal(url: string) {
  Linking.openURL(url).catch(() => {});
}

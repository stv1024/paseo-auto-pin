import { useState } from "react";
import { Text, View, Pressable } from "react-native";
import { openExternalUrl, useTranslation, type PluginSurfaceProps } from "@getpaseo/plugin/client";
import { messages } from "./messages";

export function AuthorFooter({ colors }: { colors: PluginSurfaceProps["theme"]["colors"] }) {
  const { t } = useTranslation(messages);
  const [failed, setFailed] = useState(false);
  const links = [
    [t("author.followX"), "https://x.com/stv1024"],
    [t("author.morePlugins"), "https://paseo.sh/plugins/stv1024"],
  ] as const;

  async function open(url: string) {
    setFailed(false);
    try { await openExternalUrl(url); }
    catch { setFailed(true); }
  }

  return (
    <View style={{ gap: 4 }}>
      <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", columnGap: 16 }}>
        <Text style={{ color: colors.foregroundMuted, fontSize: 12 }}>{t("author.builtBy")}</Text>
        <View style={{ flexDirection: "row", flexWrap: "wrap", maxWidth: "100%", columnGap: 16 }}>
          {links.map(([label, url]) => (
            <Pressable key={url} accessibilityRole="link" onPress={() => void open(url)}
              style={{ maxWidth: "100%", paddingVertical: 8 }}>
              <Text style={{ color: colors.foreground, fontSize: 12, textDecorationLine: "underline" }}>{label}</Text>
            </Pressable>
          ))}
        </View>
      </View>
      {failed ? <Text accessibilityRole="alert" style={{ color: colors.statusDanger, fontSize: 12 }}>{t("author.linkError")}</Text> : null}
    </View>
  );
}

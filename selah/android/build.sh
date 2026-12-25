#!/usr/bin/env bash
# Builds and signs the Selah Android app.
#   bash android/build.sh https://your-site.com      -> public/app/selah.apk
# Needs the Android SDK (ANDROID_HOME) with build-tools 36 and platform 36, Java 17 or newer, Node, and the signing key in
# SELAH_KEYSTORE (a file path) and SELAH_KEYSTORE_PASSWORD. Keep that key safe: updates must be signed with the same one.
set -euo pipefail
cd "$(dirname "$0")/.."
SITE="${1:-}"; SITE="${SITE%/}"
if [ -n "$SITE" ] && ! [[ "$SITE" =~ ^https://[A-Za-z0-9.-]+$ ]]; then echo "Give the address like this: https://your-site.com"; exit 1; fi
: "${ANDROID_HOME:?Set ANDROID_HOME to your Android SDK}"; : "${SELAH_KEYSTORE:?Set SELAH_KEYSTORE to your signing key file}"; : "${SELAH_KEYSTORE_PASSWORD:?Set SELAH_KEYSTORE_PASSWORD}"
T=$(ls -d "$ANDROID_HOME"/build-tools/36* | sort -V | tail -1); JAR="$ANDROID_HOME/platforms/android-36/android.jar"; B=android/build
VERSION="$(node -p "require('./package.json').version")"; CODE="${SELAH_VERSION_CODE:-$(( ($(date +%s) - 1766600000) / 600 ))}"
rm -rf "$B"; mkdir -p "$B/classes" "$B/dex" "$B/gen" public/app
node web/build.mjs android "$SITE"
printf '%s\n' "$SITE" > "$B/assets/site.txt"
"$T/aapt2" compile --dir android/res -o "$B/res.zip"
"$T/aapt2" link -o "$B/base.apk" -I "$JAR" --manifest android/AndroidManifest.xml --java "$B/gen" -A "$B/assets" --min-sdk-version 26 --target-sdk-version 36 --version-code "$CODE" --version-name "$VERSION" -0 mp3 -0 woff2 -0 webp "$B/res.zip"
javac -nowarn -source 11 -target 11 -Xlint:-options -encoding UTF-8 -classpath "$JAR" -d "$B/classes" $(find android/java "$B/gen" -name '*.java')
"$T/d8" --release --min-api 26 --lib "$JAR" --output "$B/dex" $(find "$B/classes" -name '*.class')
(cd "$B/dex" && zip -q -X ../base.apk classes.dex)
"$T/zipalign" -P 16 -f 4 "$B/base.apk" "$B/aligned.apk"
"$T/apksigner" sign --ks "$SELAH_KEYSTORE" --ks-pass env:SELAH_KEYSTORE_PASSWORD --key-pass env:SELAH_KEYSTORE_PASSWORD --out public/app/selah.apk "$B/aligned.apk"
rm -f public/app/selah.apk.idsig
"$T/apksigner" verify public/app/selah.apk && echo "Built public/app/selah.apk, version $VERSION ($CODE), $(du -h public/app/selah.apk | cut -f1), site: ${SITE:-none yet}"

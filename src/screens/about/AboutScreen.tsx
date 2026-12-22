import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Body, Heading } from '@/shared/components/AppText';
import { BackIcon } from '@/shared/components/icons/BackIcon';
import { RoundIconButton } from '@/shared/components/RoundIconButton';
import { FadeIn } from '@/shared/motion/FadeIn';
import { appText } from '@/shared/text/appText';
import { colors, layout, spaceUnit } from '@/shared/theme/theme';
import { useFluidSize } from '@/shared/theme/useFluidSize';
import { useWideLayout } from '@/shared/theme/useWideLayout';

import { AboutPicture } from './AboutPicture';

type AboutScreenProps = {
  version?: string;
  /** Shown as plain text, never as a link. */
  contactEmail?: string;
  onBack: () => void;
};

export function AboutScreen({ version, contactEmail, onBack }: AboutScreenProps) {
  const isWide = useWideLayout();
  const fluidSize = useFluidSize();
  const insets = useSafeAreaInsets();

  const headerSpace = spaceUnit * (isWide ? 8 : 4);
  const sidePadding = isWide ? fluidSize(20, 0.04, 56) : spaceUnit * 5;

  return (
    <View style={styles.screen}>
      <FadeIn>
        <ScrollView contentContainerStyle={styles.content}>
          <View
            style={[
              styles.header,
              {
                paddingTop: insets.top + spaceUnit * (isWide ? 8 : 5),
                paddingLeft: insets.left + headerSpace,
                paddingRight: insets.right + headerSpace,
              },
            ]}
          >
            <RoundIconButton label={appText.about.back} icon={<BackIcon />} onPress={onBack} />
            <View
              accessible
              accessibilityRole="image"
              accessibilityLabel={appText.about.pictureLabel}
              style={[styles.picture, isWide && styles.pictureWide]}
            >
              <AboutPicture />
            </View>
          </View>

          <View
            style={[
              styles.page,
              isWide ? styles.pageWide : styles.pageStacked,
              {
                paddingLeft: insets.left + sidePadding,
                paddingRight: insets.right + sidePadding,
                paddingBottom: insets.bottom + spaceUnit * (isWide ? 14 : 7),
              },
            ]}
          >
            <View style={styles.intro}>
              <Heading style={[styles.title, isWide && { fontSize: fluidSize(36, 0.05, 60) }]}>
                {appText.about.title}
              </Heading>
              <Body style={isWide ? styles.introTextWide : styles.introText}>
                {appText.about.intro}
              </Body>
            </View>

            <View style={isWide ? styles.promisesWide : styles.promises}>
              {appText.about.promises.map((promise) => (
                <View key={promise.title} style={[styles.promise, isWide && styles.promiseWide]}>
                  <Heading
                    weight="bold"
                    style={[styles.promiseTitle, isWide && styles.promiseTitleWide]}
                  >
                    {promise.title}
                  </Heading>
                  <Body style={isWide ? styles.promiseTextWide : styles.promiseText}>
                    {promise.text}
                  </Body>
                </View>
              ))}
            </View>

            <View style={styles.contact}>
              {!!contactEmail && (
                <Body weight="bold" style={styles.contactText}>
                  {appText.about.contact(contactEmail)}
                </Body>
              )}
              {!!version && (
                <Body weight="bold" style={styles.contactText}>
                  {appText.about.version(version)}
                </Body>
              )}
            </View>
          </View>
        </ScrollView>
      </FadeIn>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.surface },
  content: { flexGrow: 1 },
  header: { backgroundColor: colors.about },
  picture: {
    width: '100%',
    maxWidth: 358,
    aspectRatio: 640 / 230,
    alignSelf: 'center',
    marginTop: spaceUnit * 3,
    marginBottom: spaceUnit * 5,
  },
  pictureWide: {
    maxWidth: 760,
    marginTop: spaceUnit * -6,
    marginBottom: spaceUnit * 6,
  },
  page: { flexGrow: 1, width: '100%', maxWidth: layout.pageMaxWidth, alignSelf: 'center' },
  pageStacked: { paddingTop: spaceUnit * 7, gap: 22 },
  pageWide: { paddingTop: spaceUnit * 12, gap: spaceUnit * 10 },
  intro: { gap: 10 },
  title: { fontSize: 36 },
  introText: { fontSize: 18, lineHeight: 26 },
  introTextWide: { fontSize: 22, lineHeight: 32 },
  promises: { gap: spaceUnit * 4 },
  promisesWide: { flexDirection: 'row', gap: spaceUnit * 8 },
  promise: { gap: spaceUnit },
  promiseWide: { flex: 1 },
  // Joined letters make "offline" hard to read in this font.
  promiseTitle: { fontSize: 23, fontVariant: ['no-common-ligatures'] },
  promiseTitleWide: { fontSize: 28 },
  promiseText: { fontSize: 17, lineHeight: 25 },
  promiseTextWide: { fontSize: 18, lineHeight: 26 },
  contact: { marginTop: 'auto' },
  contactText: { fontSize: 16, lineHeight: 24, color: colors.textMuted },
});

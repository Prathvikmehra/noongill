// This developer-only screen diagnoses Android multi-word Hindi button clipping across 13 text variants.
// It uses Screen, Card, CopyButton, TextLabFirst, TextLabMore, and textLabMeasure runtime layout events.
// Temporary diagnostic route opened from Settings > About and support; sends no data off the phone.

import React, { useMemo, useState } from 'react';
import { Text } from 'react-native';
import Screen from '../components/Screen';
import Card from '../components/Card';
import CopyButton from '../components/CopyButton';
import TextLabFirst from '../components/TextLabFirst';
import TextLabMore from '../components/TextLabMore';
import { t } from '../data/strings';
import { useColors } from '../utils/ThemeContext';
import { useLanguage } from '../utils/LanguageContext';
import {
  buildLabReport,
  formatMeasure,
  getDeviceSummary,
  makeTextLabStyles,
  roundDim,
} from '../utils/textLabMeasure';

const CAPTIONS = {
  V1: 'V1: Real Button (quiet, new layout)',
  V2: 'V2: Old layout (center + flexShrink)',
  V3: 'V3: Plain Text (no style)',
  V4: 'V4: AppText bold in View stretch',
  V5: 'V5: AppText regular weight (not bold)',
  V6: 'V6: Bold Text fontSize 16 (no lineHeight)',
  V7: 'V7: Bold Text with numberOfLines=2',
  V8: 'V8: Text fontFamily sans-serif-medium',
  V9: 'V9: Bold Text includeFontPadding=false',
  V10: 'V10: Non-breaking space (U+00A0)',
  V11: 'V11: Two words as nested Text elements',
  V12: 'V12: Primary Button (findRightDoor)',
  V13: 'V13: Hard-coded Gujarati and English Buttons',
};

export default function TextLabScreen() {
  const colors = useColors();
  const { language } = useLanguage();
  const factor = language === 'hi' || language === 'gu' ? 1.55 : 1.35;
  const styles = useMemo(
    () => makeTextLabStyles(colors, Math.ceil(16 * factor)),
    [colors, factor]
  );
  const [m, setM] = useState({});
  const label = t('fix.myCasesButton');
  const onLay = (id) => (e) => {
    const { width, height } = e.nativeEvent.layout;
    setM((p) => ({
      ...p,
      [id]: { ...p[id], w: roundDim(width), h: roundDim(height) },
    }));
  };
  const onTxt = (id) => (e) => {
    const lines = (e.nativeEvent.lines || []).map((l) => l.text);
    setM((p) => ({ ...p, [id]: { ...p[id], lines } }));
  };
  const bind = (id) => ({ onLayout: onLay(id), onTextLayout: onTxt(id) });
  const measureFor = (id) =>
    id === 'V13'
      ? `gu: ${formatMeasure(m.V13gu)}\nen: ${formatMeasure(m.V13en)}`
      : formatMeasure(m[id]);
  const device = getDeviceSummary(language);
  const report = buildLabReport(
    device,
    Object.entries(CAPTIONS).map(([id, cap]) => [cap, measureFor(id)])
  );

  return (
    <Screen>
      <Card>
        <Text style={styles.title}>Text lab (temporary diagnostic)</Text>
        <Text style={styles.dev}>{device}</Text>
        <CopyButton
          accessibilityLabel="Copy lab report"
          label="Copy lab report"
          style={styles.copy}
          testID="copy-textlab-btn"
          text={report}
        />
      </Card>
      <TextLabFirst
        bind={bind}
        captions={CAPTIONS}
        label={label}
        measureFor={measureFor}
        onLay={onLay}
        onTxt={onTxt}
        styles={styles}
      />
      <TextLabMore
        bind={bind}
        captions={CAPTIONS}
        door={t('fix.findRightDoor')}
        enLabel="My cases"
        guLabel="મારા કેસ"
        label={label}
        measureFor={measureFor}
        onLay={onLay}
        onTxt={onTxt}
        styles={styles}
      />
    </Screen>
  );
}

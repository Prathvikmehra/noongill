// This component renders variants V1 through V7 for the temporary text-layout lab.
// All captions and text values come via props so no English UI copy is hardcoded here.
// Used only by app/textlab.jsx so each file stays well under the 120-line limit.

import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import AppText from './AppText';
import Button from './Button';
import TextLabBox from './TextLabBox';

export default function TextLabFirst({
  captions,
  label,
  styles,
  measureFor,
  bind,
  onLay,
  onTxt,
}) {
  const items = [
    [
      'V1',
      <Button
        key="V1"
        onLabelLayout={onLay('V1')}
        onPress={() => {}}
        onTextLayout={onTxt('V1')}
        title={label}
        variant="quiet"
      />,
    ],
    [
      'V2',
      <TouchableOpacity
        accessibilityLabel={label}
        accessibilityRole="button"
        key="V2"
        onPress={() => {}}
        style={styles.oldBtn}
      >
        <AppText bold size="body" style={styles.oldTxt} {...bind('V2')}>
          {label}
        </AppText>
      </TouchableOpacity>,
    ],
    [
      'V3',
      <Text key="V3" {...bind('V3')}>
        {label}
      </Text>,
    ],
    [
      'V4',
      <View key="V4" style={styles.stretch}>
        <AppText bold size="body" {...bind('V4')}>
          {label}
        </AppText>
      </View>,
    ],
    [
      'V5',
      <AppText key="V5" size="body" {...bind('V5')}>
        {label}
      </AppText>,
    ],
    [
      'V6',
      <Text key="V6" style={styles.v6} {...bind('V6')}>
        {label}
      </Text>,
    ],
    [
      'V7',
      <Text key="V7" numberOfLines={2} style={styles.v7} {...bind('V7')}>
        {label}
      </Text>,
    ],
  ];

  return items.map(([id, el]) => (
    <TextLabBox key={id} caption={captions[id]} measureText={measureFor(id)}>
      {el}
    </TextLabBox>
  ));
}

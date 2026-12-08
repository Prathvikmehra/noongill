// This component renders variants V8 through V13 for the temporary text-layout lab.
// Captions and labels are passed as props so this helper stays free of hardcoded English text.
// Used only by app/textlab.jsx so both files remain well within the 120-line ceiling.

import React from 'react';
import { Text, View } from 'react-native';
import AppText from './AppText';
import Button from './Button';
import TextLabBox from './TextLabBox';

export default function TextLabMore({
  captions,
  label,
  door,
  guLabel,
  enLabel,
  styles,
  measureFor,
  bind,
  onLay,
  onTxt,
}) {
  const [w1, ...more] = label.split(' ');
  const rest = more.join(' ');
  const items = [
    [
      'V8',
      <Text key="V8" style={styles.v8} {...bind('V8')}>
        {label}
      </Text>,
    ],
    [
      'V9',
      <Text key="V9" style={styles.v9} {...bind('V9')}>
        {label}
      </Text>,
    ],
    [
      'V10',
      <AppText bold key="V10" size="body" {...bind('V10')}>
        {label.replace(/ /g, '\u00A0')}
      </AppText>,
    ],
    [
      'V11',
      <Text key="V11" style={styles.v7} {...bind('V11')}>
        <Text>{w1}</Text>
        {rest ? <Text>{` ${rest}`}</Text> : null}
      </Text>,
    ],
    [
      'V12',
      <Button
        key="V12"
        onLabelLayout={onLay('V12')}
        onPress={() => {}}
        onTextLayout={onTxt('V12')}
        title={door}
        variant="primary"
      />,
    ],
    [
      'V13',
      <View key="V13">
        <Button
          onLabelLayout={onLay('V13gu')}
          onPress={() => {}}
          onTextLayout={onTxt('V13gu')}
          title={guLabel}
          variant="quiet"
        />
        <Button
          onLabelLayout={onLay('V13en')}
          onPress={() => {}}
          onTextLayout={onTxt('V13en')}
          title={enLabel}
          variant="quiet"
        />
      </View>,
    ],
  ];

  return items.map(([id, el]) => (
    <TextLabBox key={id} caption={captions[id]} measureText={measureFor(id)}>
      {el}
    </TextLabBox>
  ));
}

// This file renders the full-screen add-photo flow for a case evidence item.
// It supports camera capture (after calm permission explanation) and system gallery picking.
// Copies chosen photos into private document storage via utils/photos.js and ticks the item.

import React, { useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import CameraCapture from '../../../components/CameraCapture';
import CameraPermissionView from '../../../components/CameraPermissionView';
import PhotoPreview from '../../../components/PhotoPreview';
import { useCases } from '../../../utils/CasesContext';
import { addPhoto } from '../../../utils/photos';
import { t } from '../../../data/strings';

const strParam = (v) => (typeof v === 'string' ? v : '');

export default function AddPhotoScreen() {
  const params = useLocalSearchParams();
  const caseId = strParam(params.caseId);
  const evidenceKey = strParam(params.evidenceKey);
  const { cases, updateCase } = useCases();
  const caseItem = (cases || []).find((c) => c.id === caseId);
  const [perm, requestPermission] = useCameraPermissions();
  const [step, setStep] = useState('choose');
  const [previewUri, setPreviewUri] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const saveUri = async (uri) => {
    if (!uri || !caseItem) return;
    setSaving(true);
    setError('');
    const res = await addPhoto(caseItem.id, evidenceKey, uri);
    setSaving(false);
    if (!res.ok) {
      setError(t('fix.caseDetails.photo.saveFailed'));
      return;
    }
    const nextPhotos = [...(caseItem.photos || []), res.photo];
    const ev = caseItem.evidence || {};
    const nextEv = evidenceKey ? { ...ev, [evidenceKey]: true } : ev;
    updateCase(caseItem.id, { photos: nextPhotos, evidence: nextEv });
    router.back();
  };

  const openGallery = async () => {
    setError('');
    const picked = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7,
    });
    if (!picked.canceled && picked.assets?.[0]?.uri) {
      await saveUri(picked.assets[0].uri);
    }
  };

  if (step === 'camera') {
    return (
      <CameraCapture
        onBack={() => setStep('choose')}
        onCapture={(uri) => {
          setPreviewUri(uri);
          setStep('preview');
        }}
      />
    );
  }
  if (step === 'preview') {
    return (
      <PhotoPreview
        error={error}
        onRetake={() => {
          setPreviewUri('');
          setStep('camera');
        }}
        onUse={() => saveUri(previewUri)}
        saving={saving}
        uri={previewUri}
      />
    );
  }

  return (
    <CameraPermissionView
      error={error}
      onContinue={async () => {
        const res = await requestPermission();
        setStep(res && res.granted ? 'camera' : 'denied');
      }}
      onGallery={openGallery}
      onNotNow={() => setStep('choose')}
      onTakePhoto={() => setStep(perm && perm.granted ? 'camera' : 'explain')}
      saving={saving}
      step={step}
    />
  );
}

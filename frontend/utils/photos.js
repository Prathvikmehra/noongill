// This file manages private case evidence photos in the app's document folder.
// It uses expo-file-system Paths, File, and Directory (the current class-based SDK API).
// Used by fix/photo.jsx, fix/photo-view.jsx, CasesContext.jsx, and deleteAll.js.

import { Directory, File, Paths } from 'expo-file-system';
import { todayText } from './dates';

let seq = 0;

export function photoUri(relPath) {
  if (!relPath || typeof relPath !== 'string') return '';
  return new File(Paths.document, ...relPath.split('/')).uri;
}

export async function addPhoto(caseId, evidenceKey, sourceUri) {
  if (!caseId || !sourceUri) return { ok: false };
  try {
    seq += 1;
    const id = `${Date.now()}-${seq}`;
    const clean = String(sourceUri).split('?')[0].toLowerCase();
    const ext = clean.endsWith('.png') ? 'png' : 'jpg';
    const filename = `${id}.${ext}`;
    const relPath = `evidence/${caseId}/${filename}`;
    const dir = new Directory(Paths.document, 'evidence', String(caseId));
    dir.create({ intermediates: true, idempotent: true });
    const src = new File(sourceUri);
    const dest = new File(dir, filename);
    await src.copy(dest);
    return {
      ok: true,
      photo: {
        id,
        evidence: evidenceKey || '',
        file: relPath,
        addedOn: todayText(),
      },
    };
  } catch {
    return { ok: false };
  }
}

export async function removePhoto(photo) {
  if (!photo || !photo.file) return { ok: false };
  try {
    const target = new File(Paths.document, ...photo.file.split('/'));
    if (target.exists) target.delete();
    return { ok: true };
  } catch {
    return { ok: false };
  }
}

export async function removeCasePhotos(caseId) {
  if (!caseId) return { ok: false };
  try {
    const dir = new Directory(Paths.document, 'evidence', String(caseId));
    if (dir.exists) dir.delete();
    return { ok: true };
  } catch {
    return { ok: false };
  }
}

export async function removeAllEvidencePhotos() {
  try {
    const dir = new Directory(Paths.document, 'evidence');
    if (dir.exists) dir.delete();
    return { ok: true };
  } catch {
    return { ok: false };
  }
}

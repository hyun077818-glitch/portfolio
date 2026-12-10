import { doc, getDoc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore';
import { portfolioData, sharedData } from '../data/portfolioData';
import { ADMIN_EMAIL, db } from './firebase';

const CACHE_KEY = 'diego-portfolio-cms-v1';

export function cloneData(obj) {
  return JSON.parse(JSON.stringify(obj));
}

export function getDefaultSiteData() {
  return cloneData({
    ko: portfolioData.ko,
    en: portfolioData.en,
    shared: sharedData,
  });
}

export function loadCachedSiteData() {
  if (typeof window === 'undefined') return getDefaultSiteData();
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return getDefaultSiteData();
    const parsed = JSON.parse(raw);
    if (parsed && parsed.ko && parsed.en && parsed.shared) {
      return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return getDefaultSiteData();
}

export function saveCachedSiteData(siteData) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({
        ko: siteData.ko,
        en: siteData.en,
        shared: siteData.shared,
      })
    );
  } catch {
    // ignore storage errors
  }
}

export function subscribePortfolioData(onData, onError) {
  const ref = doc(db, 'portfolio', 'main');
  return onSnapshot(
    ref,
    (snap) => {
      if (snap.exists()) {
        const d = snap.data();
        if (d && d.ko && d.en && d.shared) {
          const clean = {
            ko: d.ko,
            en: d.en,
            shared: d.shared,
          };
          saveCachedSiteData(clean);
          onData(clean, true);
          return;
        }
      }
      onData(getDefaultSiteData(), false);
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

export async function ensureInitialPortfolioSeeded(user) {
  if (!user || user.email?.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) return false;
  const ref = doc(db, 'portfolio', 'main');
  const snap = await getDoc(ref);
  if (!snap.exists()) {
    const defaults = getDefaultSiteData();
    await setDoc(ref, {
      ko: defaults.ko,
      en: defaults.en,
      shared: defaults.shared,
      updatedAt: serverTimestamp(),
      updatedBy: ADMIN_EMAIL,
    });
    return true;
  }
  return false;
}

export async function savePortfolioToCloud(siteData, user) {
  if (!user || user.email?.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
    throw new Error('Unauthorized account');
  }
  const clean = cloneData({
    ko: siteData.ko,
    en: siteData.en,
    shared: siteData.shared,
  });
  const ref = doc(db, 'portfolio', 'main');
  await setDoc(ref, {
    ko: clean.ko,
    en: clean.en,
    shared: clean.shared,
    updatedAt: serverTimestamp(),
    updatedBy: ADMIN_EMAIL,
  });
  saveCachedSiteData(clean);
}

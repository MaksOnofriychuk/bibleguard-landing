export const site = {
  name: 'BibleGuard',
  appStore: 'https://apps.apple.com/app/id6832543963',
  googlePlay: 'https://play.google.com/store/apps/details?id=com.bibleguard.app',
  /** The e-mail domain the support address will use. */
  emailDomain: 'bibleguard.app',
  /** The support e-mail. null until Alex and Max confirm a working mailbox (the planned address is
   *  support@<emailDomain>, KB D-2026-11-22-31). While it is null no page shows an address or a mailto
   *  link: they point to the Support page instead. Set it to a string and every place picks it up. */
  email: null as string | null,
  publisher: 'Oleksandr Yashchuk',
  publisherFull: 'Oleksandr Yashchuk, sole proprietor',
  nip: '6793258161',
  regon: '524238339',
  address: 'ul. Na Zjeździe 11/5, 30-527 Kraków, Poland',
  /** The same address in parts, for the Organization JSON-LD. */
  street: 'ul. Na Zjeździe 11/5',
  postalCode: '30-527',
  city: 'Kraków',
  country: 'PL',
  /** App Store numeric id, for the Smart App Banner. */
  appStoreId: '6832543963',
  year: 2026,
  /** The app's defaults, as the mockups and copy quote them (unscroll core-domain defaultUnlockUnits and
   *  brand-schema unlockDurationMinutes.default). Change them here if the app's defaults change. */
  unlockVerses: 10,
  unlockMinutes: 15,
};

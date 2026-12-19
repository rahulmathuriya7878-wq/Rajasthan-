export type PolicyPageId =
  | 'privacy-policy'
  | 'disclaimer'
  | 'terms'
  | 'about-us'
  | 'contact-us'
  | 'dmca';

interface PolicyNavItem {
  id: PolicyPageId;
  label: string;
}

export const POLICY_NAV_ITEMS: PolicyNavItem[] = [
  { id: 'privacy-policy', label: 'Privacy Policy' },
  { id: 'disclaimer', label: 'Disclaimer' },
  { id: 'terms', label: 'Terms & Conditions' },
  { id: 'about-us', label: 'About Us' },
  { id: 'contact-us', label: 'Contact Us' },
  { id: 'dmca', label: 'DMCA & Copyright' },
];

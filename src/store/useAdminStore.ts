import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type AdminRole = 'owner' | 'super_admin' | 'admin' | 'support' | 'printing' | 'dispatch' | 'readonly';

export interface PricingSettings {
  stickerBasePrice: number;
  replacementStickerPrice: number;
  shippingCharges: number;
  taxPercent: number;
  codCharges: number;
}

export interface FAQData {
  q: string;
  a: string;
}

export interface FeatureData {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface CMSContent {
  heroTitle: string;
  heroSub: string;
  announcementText: string;
  promoBannerText: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  stickerImageUrl: string;
  mockupImageUrl: string;
  faqGeneral: FAQData[];
  faqStickers: FAQData[];
  faqPrivacy: FAQData[];
  featuresList: FeatureData[];
}

export interface Coupon {
  code: string;
  type: 'percent' | 'fixed';
  value: number;
  active: boolean;
  minOrder: number;
}

export interface SupportTicket {
  id: string;
  customerName: string;
  customerEmail: string;
  subject: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'pending' | 'resolved' | 'closed';
  category: 'delivery' | 'activation' | 'account' | 'billing';
  messages: Array<{ sender: 'customer' | 'support'; text: string; time: string }>;
  internalNotes: string;
  assignedTo: string;
  timestamp: string;
}

export interface AuditLog {
  timestamp: string;
  adminEmail: string;
  action: string;
  role: string;
  ip: string;
  details: string;
}

interface AdminState {
  simulatedRole: AdminRole;
  pricingRules: PricingSettings;
  cmsContent: CMSContent;
  coupons: Coupon[];
  tickets: SupportTicket[];
  auditLogs: AuditLog[];
  
  // Actions
  setRole: (role: AdminRole) => void;
  updatePricing: (rules: Partial<PricingSettings>) => void;
  updateCMS: (content: Partial<CMSContent>) => void;
  addCoupon: (coupon: Coupon) => void;
  toggleCoupon: (code: string) => void;
  addAuditLog: (action: string, details: string) => void;
  updateTicketStatus: (id: string, status: SupportTicket['status']) => void;
  replyToTicket: (id: string, replyText: string) => void;
  addTicketInternalNote: (id: string, note: string) => void;
  assignTicket: (id: string, staffName: string) => void;
}

export const useAdminStore = create<AdminState>()(
  persist(
    (set, get) => ({
      simulatedRole: 'owner',
      pricingRules: {
        stickerBasePrice: 299,
        replacementStickerPrice: 149,
        shippingCharges: 0,
        taxPercent: 18,
        codCharges: 40
      },
      cmsContent: {
        heroTitle: 'Smart QR Tags. Absolute Protection.',
        heroSub: 'Protect your vehicle, resolve parking issues anonymously, and share emergency medical details without exposing your phone number.',
        announcementText: '🎉 Rahi Tag v2.0 Live! Order your vehicle protection kit today with free delivery.',
        promoBannerText: 'Save 33% on Fleet packages containing 10+ stickers!',
        contactEmail: 'support@rahitag.com',
        contactPhone: '+91 88822 99911',
        contactAddress: 'Rahi Security Tech, Dwarka Sector 12, New Delhi, India 110075',
        stickerImageUrl: '/src/assets/sticker_packaged.png',
        mockupImageUrl: '/src/assets/car_windshield_mockup.png',
        faqGeneral: [
          { q: 'How does Rahi Tag protect my privacy?', a: 'Rahi Tag routes all citizen communications through our anonymous cellular proxy gateway. Rescuers scan the QR and call or message you without ever seeing your real phone number.' },
          { q: 'Do citizens need a special app to scan?', a: 'No application required. Scanning any Rahi Tag QR code instantly opens a secure, mobile-optimized web page in the citizen\'s default browser.' },
          { q: 'How does the emergency contact system work?', a: 'During onboarding, you provide emergency relative contacts and optional medical data like blood group. In road incidents, first responders scan your tag to access these SOS details anonymously.' },
        ],
        faqStickers: [
          { q: 'Are Rahi Tag stickers weatherproof?', a: 'Yes. Our tags use Grade 7 retro-reflective industrial vinyl with UV protection layers. They survive extreme summer heat, monsoons, and regular car washes.' },
          { q: 'What is the delivery timeline?', a: 'Orders are dispatched within 24 hours. Delivery across major Indian cities takes 3–5 business days via express courier. Rural areas may take 5–7 days.' },
          { q: 'How do I get a replacement sticker?', a: 'Log into your Client Portal, go to Stickers, click "Report Lost", and request a replacement. It ships free of charge and links automatically to your existing vehicle record.' },
        ],
        faqPrivacy: [
          { q: 'Can anyone see my home address from my QR?', a: 'Absolutely not. The public scan portal only shows masked vehicle details (brand, partial plate) and emergency SOS data. Your home address, billing info, and full personal data are never exposed.' },
          { q: 'How do I transfer ownership when selling my car?', a: 'Go to "My Vehicles" in your Client Portal, select the vehicle, and click "Transfer Ownership". Enter the new owner\'s email — they receive a link to activate the tag under their account.' },
        ],
        featuresList: [
          { id: '1', title: 'Quick 30s Activation', description: 'Scan, fill your profile, and protect your vehicle in under 30 seconds.', icon: 'Zap' },
          { id: '2', title: 'Lost Tag Recovery', description: 'Order a replacement and instantly link it to your existing account.', icon: 'Search' },
          { id: '3', title: '1-Click Transfer', description: 'Selling your vehicle? Transfer ownership or wipe logs instantly.', icon: 'RefreshCw' },
          { id: '4', title: 'WhatsApp & SMS Alerts', description: 'Receive instant notifications on WhatsApp and SMS simultaneously.', icon: 'Milestone' },
          { id: '5', title: 'Full Scan Audit Logs', description: 'Track every scan with timestamps and rough location highlights.', icon: 'History' },
          { id: '6', title: 'Future-Ready System', description: 'Compatible with society gates, parking spots, and toll networks.', icon: 'Layers3' }
        ]
      },
      coupons: [
        { code: 'RAHI10', type: 'percent', value: 10, active: true, minOrder: 500 },
        { code: 'SECURE50', type: 'fixed', value: 50, active: true, minOrder: 299 },
        { code: 'FLEETSAVE', type: 'percent', value: 20, active: false, minOrder: 1500 }
      ],
      tickets: [
        {
          id: 'TKT-1082',
          customerName: 'Rahul Sen',
          customerEmail: 'rahul@example.com',
          subject: 'Sticker QR not scanning under low light',
          priority: 'high',
          status: 'open',
          category: 'activation',
          messages: [
            { sender: 'customer', text: 'My sticker arrived yesterday but when I scan it in the garage it fails. Is it a print issue?', time: '2026-07-12T08:30:00Z' }
          ],
          internalNotes: 'Might be light reflection angle. Advised clean angle.',
          assignedTo: 'Ananya Sharma',
          timestamp: '2026-07-12T08:30:00Z'
        },
        {
          id: 'TKT-1094',
          customerName: 'Vikram Mehta',
          customerEmail: 'vikram@mehta.com',
          subject: 'Bulk order delivery status',
          priority: 'medium',
          status: 'pending',
          category: 'delivery',
          messages: [
            { sender: 'customer', text: 'Ordered 15 tags for our courier fleet. When will they arrive?', time: '2026-07-11T12:00:00Z' }
          ],
          internalNotes: 'Dispatched via DTDC tracker number 882193.',
          assignedTo: 'Kabir Verma',
          timestamp: '2026-07-11T12:00:00Z'
        }
      ],
      auditLogs: [
        { timestamp: '2026-07-12T10:00:00Z', adminEmail: 'owner@rahi.security', action: 'Login', role: 'owner', ip: '192.168.1.1', details: 'Successful authentication session' },
        { timestamp: '2026-07-12T10:15:00Z', adminEmail: 'owner@rahi.security', action: 'Update Price', role: 'owner', ip: '192.168.1.1', details: 'Base price adjusted to ₹299' }
      ],

      setRole: (role) => {
        set({ simulatedRole: role });
        get().addAuditLog('Change Role', `Switched active administrative view role to ${role}`);
      },

      updatePricing: (rules) => {
        set((state) => ({ pricingRules: { ...state.pricingRules, ...rules } }));
        get().addAuditLog('Update Pricing', `Adjusted parameters: ${JSON.stringify(rules)}`);
      },

      updateCMS: (content) => {
        set((state) => ({ cmsContent: { ...state.cmsContent, ...content } }));
        get().addAuditLog('Update CMS', `Adjusted homepage content parameters`);
      },

      addCoupon: (coupon) => {
        set((state) => ({ coupons: [...state.coupons, coupon] }));
        get().addAuditLog('Create Coupon', `Added promo code ${coupon.code}`);
      },

      toggleCoupon: (code) => {
        set((state) => ({
          coupons: state.coupons.map((c) => (c.code === code ? { ...c, active: !c.active } : c))
        }));
        get().addAuditLog('Toggle Coupon', `Toggled activation status for promo ${code}`);
      },

      addAuditLog: (action, details) => {
        const newLog: AuditLog = {
          timestamp: new Date().toISOString(),
          adminEmail: 'simulated-admin@rahi.security',
          action,
          role: get().simulatedRole,
          ip: '103.45.92.108',
          details
        };
        set((state) => ({ auditLogs: [newLog, ...state.auditLogs].slice(0, 100) }));
      },

      updateTicketStatus: (id, status) => {
        set((state) => ({
          tickets: state.tickets.map((t) => (t.id === id ? { ...t, status } : t))
        }));
        get().addAuditLog('Update Ticket Status', `Ticket ${id} status updated to ${status}`);
      },

      replyToTicket: (id, replyText) => {
        set((state) => ({
          tickets: state.tickets.map((t) =>
            t.id === id
              ? {
                  ...t,
                  messages: [...t.messages, { sender: 'support', text: replyText, time: new Date().toISOString() }],
                  status: 'pending' as const
                }
              : t
          )
        }));
        get().addAuditLog('Reply to Ticket', `Replied to ticket ${id}`);
      },

      addTicketInternalNote: (id, note) => {
        set((state) => ({
          tickets: state.tickets.map((t) => (t.id === id ? { ...t, internalNotes: note } : t))
        }));
        get().addAuditLog('Add Ticket Note', `Appended internal staff note to ticket ${id}`);
      },

      assignTicket: (id, staffName) => {
        set((state) => ({
          tickets: state.tickets.map((t) => (t.id === id ? { ...t, assignedTo: staffName } : t))
        }));
        get().addAuditLog('Assign Ticket', `Assigned ticket ${id} to ${staffName}`);
      }
    }),
    {
      name: 'rahi-admin-store'
    }
  )
);

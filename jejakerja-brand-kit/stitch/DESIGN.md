# Jejakerja Design System

Product: Jejakerja, a Chrome extension and web dashboard that automatically tracks job applications for Indonesian job seekers. Tagline: "Kamu fokus melamar, Jejakerja yang mencatat setiap jejaknya."

Personality: calm, trustworthy, quietly helpful. Never loud or gamified. Job hunting is stressful, so the interface should feel tidy and reassuring. Rejections are shown neutrally.

Default UI language: Indonesian (Bahasa Indonesia), casual-polite, addressing the user as "kamu". English version uses "you". Every screen must also work in dark mode.

## Colors

Rule 60-30-10: 60% white or Mist backgrounds, 30% Mist text and borders, 10% periwinkle for brand and actions.

### Light theme
| Role | Hex |
|---|---|
| Page background | #F7F8FC |
| Surface (cards, sidebar, popup) | #FFFFFF |
| Secondary surface (kanban columns, chips) | #EEF0F7 |
| Border | #DDE1EE |
| Primary text | #1F2437 |
| Secondary text | #5F6786 |
| Brand (logo, icons, large display text only) | #6383F5 |
| Action (buttons, links, focus ring) | #4B66D9 with white text |
| Selected nav item | background #E6EBFF, text #232F66 |

Never place white text on #6383F5. Buttons always use #4B66D9.

### Dark theme
| Role | Hex |
|---|---|
| Page background | #121629 |
| Surface | #1A1F38 |
| Secondary surface | #161B33 |
| Border | #2E3556 |
| Primary text | #E8EBF7 |
| Secondary text | #A3AAC6 |
| Action | #8199FA with dark text #121629 |
| Selected nav item | background #26305E, text #C9D3FF |

### Application status badges (pill shape)
| Status | Indonesian label | English label | Light bg / text | Dark bg / text |
|---|---|---|---|---|
| applied | Dilamar | Applied | #EEF0F7 / #3E4560 | #2A3150 / #C9CEE3 |
| assessment | Tes | Assessment | #E6EBFF / #3B50B0 | #26305E / #B7C4FF |
| interview | Interview | Interview | #F1EAFE / #7048C4 | #33285A / #D2BDFB |
| offer | Ditawari | Offer | #E3F6EC / #27704C | #163B2C / #8FE0B5 |
| rejected | Ditolak | Rejected | #FDE8EA / #A0424D | #43202A / #F5A3AC |
| ghosted | Tanpa kabar | No response | #FDF3DF / #8C5C0E | #3D2E14 / #F2C879 |
| withdrawn | Dibatalkan | Withdrawn | white with #DDE1EE border / #5F6786 | #1A1F38 with #2E3556 border / #A3AAC6 |

### Job risk badges (always icon + label, never color alone)
| Level | Label | Colors (same as) | Icon |
|---|---|---|---|
| Safe | Aman | offer | shield with check |
| Caution | Waspada | ghosted | warning triangle |
| Danger | Bahaya | rejected | shield with cross |

## Typography
- Headings and logo: Lexend SemiBold (600).
- UI text, tables, forms: Figtree 400 to 700.
- Scale: Display 48px, H1 32px, H2 24px, H3 20px, Body 17px web / 14px popup, Label and button 15px web / 13px popup (600), Caption 13px web / 12px popup.

## Shape and spacing
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64.
- Radius: 8px for badges and inputs, 12px for cards and buttons, 20px for panels and app icon.
- Card shadow: very soft, 0 1px 2px rgba(31,36,55,0.06) and 0 4px 12px rgba(31,36,55,0.04). No heavy shadows, no gradients except the landing hero blob.

## Components
Buttons (primary, secondary outlined, ghost link, destructive outlined red), inputs with visible labels, segmented control, toggle switch, status and risk badges, stat cards, kanban cards, data table that becomes a card list on mobile, toast, dialog, progress bar, timeline with dots, empty states with one short sentence and one action, skeleton loaders.

## Layout
- Web dashboard: 248px left sidebar with logo, menu (Ringkasan, Semua lamaran, Perlu dicek with count badge, Wawasan, Jadwal, Lowongan berisiko, Pengaturan) and a footer showing "Data terenkripsi" with a lock icon.
- Below 768px: sidebar becomes a bottom navigation with 5 items (Ringkasan, Lamaran, Perlu dicek, Wawasan, Lainnya). Stat cards in 2 columns. Kanban becomes a list with status filter chips.
- Extension popup: fixed 360px wide, max 600px tall.
- Onboarding: centered 640px card on a Mist background, with step counter and progress bar.

## Brand assets
App icon: rounded square in #6383F5 with a white lowercase "j" whose dot is preceded by small trail dots getting brighter. Wordmark "jejakerja" in Lexend SemiBold, single dark color #1F2437 (light) or #E8EBF7 (dark).

## Do not
- Do not invent new colors, gradients, or fonts.
- Do not use stock photos of people or fake company logos.
- Do not use real company names; use "PT Contoh Teknologi", "PT Sampel Digital", "CV Ilustrasi".
- Do not mix English and Indonesian on the same screen.
- Do not use emoji in the UI.

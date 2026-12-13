# Visuals and project context

## Active visuals

- `portrait-original.webp` is a deterministic resized WebP conversion of the user's supplied `vamsi-krishna.png`. No AI redrawing or generated cutout.
- `src/assets/iq-plus-plus-logo.jpg` is a byte-identical copy of the original user-supplied IQ++ mark, originally obtained from `frontend/src/assets/iq_logo.jpg` in their repository. It is imported into React so Vite verifies and emits a versioned image URL. It is displayed completely with object-fit: contain. The public copy is retained for existing links.
- The original portrait is the main hero visual and is repeated in Education and the small hero badge. The Who am I section switches between the supplied developer-at-the-computer illustration and the clickable Stories by Bobby logo. The developer illustration is imported from src/assets/developer-at-computer.png so Vite emits a versioned image URL. The previous Three.js sculpture is retired.
- CreativeStudio uses CSS illustrations to describe video editing, 2D and 3D animation. These are interactive visual studies, not published client work.
- The Instagram URL and 5K+ follower figure were supplied directly by the owner; no additional reach or engagement figures are invented.
- Japa Track uses the exact dashboard screenshot supplied by the owner (`codex-clipboard-c327fcbb-732f-446f-9798-aa565a347aa2.png`), bundled as `src/assets/project-visuals/japa-dashboard.png`. It is shown uncropped with an expand link. Figures belong to the captured view, not live portfolio telemetry.
- YatraGuard uses destination photographs already in the owner's YATRA-GUARD-SIH repository (`assets/images/tirumala.jpg` and `assets/images/varanasi.jpg`). They are bundled unchanged in `src/assets/project-visuals/`. The feature selector explains prototype workflows; it does not display simulated safety readings or imply that the photos are application screenshots. The repository's `prayagraj.png` was not used because its content depicts Varanasi rather than Prayagraj.
- The remaining five project interfaces use React, CSS and SVG in `ProductPreviews.jsx`. Their sample data, inventory and paths are demonstrations, not product screenshots or live records. IQ++ opens first; Japa Track is second, followed by YatraGuard.
- Fonts, icons and licenses are bundled locally, without external font/icon CDNs.

All former generated covers and the generated portrait cutout were moved to ignored `.versions/editorial-v1/retired-assets/`, outside `public/` and the production bundle.

## Project context

Descriptions were checked against the owner's GitHub README files, source components and project document, expanded with the user's explicit context. Private research copies remain in ignored `tmp/`.

- **Japa Track:** the user identifies it as developed for ISKCON Vijayawada, tracking Hare Krishna maha-mantra chanting across universities including KLU, VIT and SRM AP. `Japa_Track_Project_Document.md` and hero/footer source describe Hari Nama Japa Yagna, Hare Krishna Gokula Kshetram, university aggregation and a 100-crore holy-name campaign goal. React, Recharts, Google Sheets and PDF reporting are reflected. No exact university count or achieved total is invented.
- **YatraGuard:** the user identifies Tirumala and Kumbh Mela crowd-management/stampede-risk use cases. The YATRA-GUARD-SIH README describes Expo/React Native pilgrim and authority modes, simulated crowd telemetry, route alternatives, family coordination, SOS and Gemini assistance. Preventive crowd coordination is design intent; prototype status is explicit.
- **IQ++:** README and Home.jsx establish Telegram-based daily brain-teasers, math puzzles and coding practice, with protected React routes, Flask and PostgreSQL.
- **CampusFind:** README describes secured Spring Boot/React/PostgreSQL reports, transparent category/location/description matching, notifications and resolved posts. Matching is accurately called rule-based.
- **Career Gateway:** source supports student career exploration, skills/interests, resources and React/Spring Boot workflows. The embedded learning paths are illustrative.
- **QuickLink:** Java/Spring Boot URL shortening with persistence and caching. Its embedded deterministic path is local, not a hosted redirect.
- **ReviewShield AI:** ongoing NLP classification exploration. The preview explains a workflow without model accuracy or inference claims.

No invented adoption figures, participant lists, testimonials or performance claims are included. Resume-derived academic/coding figures retain their stated scope.

The Instagram profile image stories-by-bobby-profile.png was supplied directly by the owner and appears unchanged inside a circular CSS frame in Creative, linking to their Instagram page.

Footer brand marks use locally bundled Font Awesome for GitHub, LinkedIn and Instagram. The LeetCode SVG path is from the upstream Simple Icons asset: https://github.com/simple-icons/simple-icons/blob/develop/icons/leetcode.svg. No external icon request is made by the website.

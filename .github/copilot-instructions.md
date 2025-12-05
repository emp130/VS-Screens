```markdown
**Purpose**: Short, actionable instructions for AI coding agents to be productive in this React Native repo.

**Big Picture**
- **App entry**: `index.js` registers `App` (`App.js`) with `AppRegistry`.
- **Navigation**: `App.js` wraps `src/navigation/AppNavigator.js` with `SafeAreaProvider`. The app uses a native stack (`@react-navigation/native-stack`) with string route names (e.g. `SplashScreen`, `OnboardingScreen`, `SignInScreen`). Changes to routes must be updated both in `AppNavigator.js` and any `navigation.navigate` / `navigation.replace` calls.
- **UI surface**: Screens live under `src/screens/` (each feature in its own folder; many use `index.js` exports). Shared UI is in `src/components/common/` (e.g. `AuthHeader.js`, `OnboardingFooter.js`).
- **Assets & fonts**: All images/icons/fonts are centralized in `src/assets/assets.js` and physical files under `src/assets/{images,icons,fonts}`. Fonts are linked via `react-native.config.js` (`assets: ['./src/assets/fonts/']`). When adding fonts, add files to that folder and update `Fonts` keys in `assets.js`.

**Critical developer workflows & commands**
- **Start Metro**: `npm start` (or `yarn start`).
- **Android**: `npm run android` (runs `react-native run-android`). On Windows you can also run `android\gradlew.bat assembleDebug` inside the `android` folder for lower-level builds.
- **iOS**: `npm run ios` (runs `react-native run-ios`). Native iOS pods: run `bundle install` then `bundle exec pod install` inside `ios/` after native dependency changes.
- **Lint**: `npm run lint` (runs `eslint .`).
- **Tests**: `npm test` (Jest). Tests live in `__tests__/` (example: `App.test.tsx`).
- **Node requirement**: `package.json` declares `node >=20` — prefer Node 20+ when running scripts.

**Project-specific patterns & gotchas**
- **JS + TS mix**: The repo uses JavaScript files for screens/components but includes `tsconfig.json` and TypeScript dev deps. When adding types, be conservative: follow existing file extensions (add `.ts/.tsx` only if you update build configs). Tests may use `.tsx`.
- **Assets usage**: Images/icons are required via `require()` in `src/assets/assets.js` and referenced as `Images.logo`, `Icons.mail`, etc. Add new assets via the same pattern and export them in `assets.js`.
- **Fonts usage**: Components set `fontFamily` values from `Fonts` object. Ensure font file names and `Fonts` keys match exactly.
- **Navigation strings**: Route names are literal strings (e.g. `'SignInScreen'`). Refactor cautiously—search whole repo for route strings before renaming.
- **Flow control**: Onboarding and auth flows use `navigation.replace(...)` to avoid back navigation; preserve that behavior when changing flows.
- **Styling**: Components use `StyleSheet.create` with `fontFamily` and color tokens inline. Follow existing style structure rather than global CSS modules.

**Where to change things (examples)**
- Update routes: `src/navigation/AppNavigator.js` and `src/screens/**` where `navigation.navigate` or `navigation.replace` are called (e.g. `src/screens/splash/index.js` uses `navigation.replace('OnboardingScreen')`).
- Add images/icons: add files to `src/assets/images` or `src/assets/icons` and export in `src/assets/assets.js`.
- Add fonts: place files under `src/assets/fonts/` and keep `react-native.config.js` in sync; update `Fonts` keys in `src/assets/assets.js`.
- Shared components: add or modify files under `src/components/common/` and follow the existing prop patterns (e.g. `AuthHeader` uses `activeTab`/`onTabChange`).

**Testing & CI hints**
- Tests run with Jest (`npm test`). The repo has `jest.config.js`; follow its patterns when adding tests.
- Lint pre-commit/CI: run `npm run lint` locally. ESLint config is `@react-native/eslint-config`.

**Integration & external dependencies**
- Navigation: `@react-navigation/native` and `@react-navigation/native-stack` — update stack setup in `src/navigation/AppNavigator.js`.
- Native modules: `react-native-linear-gradient`, `react-native-svg`, `react-native-gesture-handler`, `react-native-safe-area-context`. After adding/updating native modules, run pod install for iOS and rebuild Android.

**AI agent guidance: actionable rules**
- When updating route names: run a global search for the literal string and update `AppNavigator.js` plus all calls to `navigation.navigate/replace`.
- When adding a new screen: create `src/screens/<feature>/index.js` exporting a default React component, and register it in `AppNavigator.js` with the exact route string.
- When adding assets: update `src/assets/assets.js` to export the new require() and use the exported key in code.
- Respect existing file extensions: don't convert `.js` files to `.ts`/`.tsx` without modifying `tsconfig` and build verification.
- Prefer modifying `components/common` for shared UI; avoid duplicating styles across screens.

**Quick reference**
- Entrypoint: `index.js` -> `App.js` -> `src/navigation/AppNavigator.js`
- Start dev server: `npm start`
- Run Android: `npm run android`
- Run iOS: `npm run ios`; pods: `bundle exec pod install`
- Lint: `npm run lint` — uses `eslint .`
- Tests: `npm test` (Jest)

If any part of this file is unclear or you want me to include extra examples (e.g., a checklist for adding a screen or a sample PR template), tell me which section to expand.
```
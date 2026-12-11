# iOS 빌드

`app/ios/` 는 `app/android/` 와 마찬가지로 git 에 올리지 않는다(.gitignore). 새로 만들 때는 아래를 그대로 따른다.

- 번들 ID `com.moduseries.pixeladventure` · Apple Team `QNURT5NDS4` · App Store 앱 ID `6845894584`
- Capacitor 8, 플러그인은 SPM 으로 들어간다(CocoaPods 불필요).

## 프로젝트 만들기
```bash
cd app
npm install
rm -rf www && cp -R ../docs www     # 내장본을 최신 docs/ 로
npx cap add ios                     # 이미 있으면 npx cap sync ios
```

## 만든 뒤 손으로 넣는 설정
`ios/App/App/Info.plist`
- `UISupportedInterfaceOrientations` / `~ipad`: LandscapeLeft, LandscapeRight 만
- `UIRequiresFullScreen` = true (아이패드에서 가로 고정을 쓰려면 필요)
- `UIStatusBarHidden` = true
- `ITSAppUsesNonExemptEncryption` = false
- `GADApplicationIdentifier` = `ca-app-pub-9017259597860535~5306931759` (iOS 용 AdMob 앱 ID, 2026-12-11 생성). 없으면 앱이 켜지자마자 꺼진다.
- `SKAdNetworkItems` 에 `cstr6suwn9.skadnetwork` (Google). 다른 광고 네트워크 식별자는 Google Mobile Ads iOS 안내서의 목록을 따른다.

`ios/App/App.xcodeproj` — App 타깃 Signing: Automatic, Team `QNURT5NDS4`.

앱 아이콘 — `ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png` 를
`docs/icon.svg` 를 1024×1024, **알파 없는** PNG 로 뽑은 것으로 바꾼다.

## 제출 전에 풀어야 하는 것
1. **게임이 아직 Android 광고 단위만 쓴다.** `docs/index.html` 의 `ADMOB_REWARD_REAL` / `ADMOB_INTER_REAL` 은 Android 단위이고
   게임은 플랫폼을 가리지 않는다. 개발본에서 `Capacitor.getPlatform()==='ios'` 일 때 아래 단위를 쓰도록 고친 뒤
   `python tools/sync.py` 로 반영한다.
   - 보상형 `rewarded`: `ca-app-pub-9017259597860535/9302017088`
   - 전면 `interstitial`: `ca-app-pub-9017259597860535/7797363722` (5회/사용자/일 빈도 제한)
   - 앱이 App Store 에 올라가면 AdMob 콘솔에서 스토어(앱 ID `6845894584`)를 연결해야 광고 제한이 풀린다.
2. 앱 추적 투명성(ATT)을 쓸지 정한다. 쓴다면 `NSUserTrackingUsageDescription` 과 `SKAdNetworkItems` 를 넣는다.
3. App Store Connect: 스크린샷(가로), 설명, 개인정보 처리(광고 식별자), 연령 등급, 심사 메모.

## 빌드
```bash
npx cap open ios    # Xcode → Product → Archive → Distribute App
```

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
- `SKAdNetworkItems` 에 `app/ios-skadnetwork-ids.txt` 의 50개를 모두 넣는다(Google Mobile Ads 안내서의 목록, 2026-12-11 기준).

`ios/App/App.xcodeproj` — App 타깃 Signing: Automatic, Team `QNURT5NDS4`.

앱 아이콘 — `ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png` 를
`docs/icon.svg` 를 1024×1024, **알파 없는** PNG 로 뽑은 것으로 바꾼다.

## 광고
- iOS 단위: 보상형 `ca-app-pub-9017259597860535/9302017088`, 전면 `ca-app-pub-9017259597860535/7797363722` (5회/사용자/일). 게임이 iOS 일 때 이 단위를 쓴다.
- **iOS 광고는 꺼져 있다**(개발본 `index.html` 의 `ADS_IOS_ENABLED=false`). TestFlight·심사·스토어가 같은 빌드라 테스트만 따로 끌 수 없기 때문이다.
  App Store 에 게시된 뒤 `true` 로 바꿔 `python tools/sync.py` 로 반영하고, AdMob 콘솔에서 iOS 앱에 스토어(앱 ID `6845894584`)를 연결한다.
- 추적 동의(ATT) 팝업은 쓰지 않는다.

스토어 입력 내용·스크린샷·심사 메모는 저장소 루트의 `APPSTORE-LISTING.md` 에 있다.

## 빌드
```bash
npx cap open ios    # Xcode → Product → Archive → Distribute App
# 2026-12-11: 명령줄 `xcodebuild archive` (Release, 자동 서명) 가 이 Mac 에서 성공하는 것을 확인했다.
```

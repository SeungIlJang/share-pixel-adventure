# AAB 빌드 가이드 (Capacitor)

## ⚡ OTA 자동 업데이트 모드 (현재 설정)
`capacitor.config.json` 에 `server.url` 이 설정돼 있습니다:
```
"server": { "url": "https://seungiljang.github.io/share-pixel-adventure/", "cleartext": false }
```
→ 앱은 **GitHub Pages 의 최신 게임을 로드**합니다. 그래서 **웹(docs)만 갱신하면
설치된 앱이 재빌드 없이 자동 업데이트**됩니다(OTA).

- **이 설정으로 AAB를 딱 한 번 재빌드·배포**하면, 그 이후 게임 변경은 재빌드 불필요.
- 오프라인: 게임의 서비스워커(`docs/service-worker.js`)가 **네트워크 우선 + 캐시 폴백**
  이라, **첫 실행만 네트워크**가 있으면 이후엔 오프라인에서도 동작하고 온라인일 때
  자동으로 최신화됩니다.
- 전제: Pages 사이트가 그 URL에서 계속 서빙되어야 함. `server.url` 을 지우면 아래
  "오프라인 번들" 방식(webDir 내장)으로 되돌아갑니다.
- Play 심사: 콘텐츠가 충분한 게임이라 일반적으로 문제없으나, "웹뷰 래퍼"로 보이지
  않도록 스토어 설명/스크린샷에 실제 게임성을 충분히 드러낼 것.

> 완전 오프라인(네트워크 전혀 불필요) 번들로 되돌리려면 `server` 블록을 지우고
> `docs/` 를 `app/www/` 로 복사한 뒤 아래 절차대로 빌드하면 됩니다.

## 게임 파일 구성과 동기화
- `docs/index.html` = 엔진, `docs/data/partN.js` = 부별 콘텐츠(지역·적·이벤트). 둘은 항상 같은 버전 쌍이어야 한다.
- 개발본(`../three-seals`)을 고친 뒤에는 저장소 루트에서 `python tools/sync.py` 로 `docs/` 에 반영한다
  (데이터 파일 해시를 `index.html` 의 `?v=` 에 자동으로 찍어 캐시 불일치를 막는다). `cp` 로 `index.html` 만 복사하면 안 된다.
- 오프라인 번들로 빌드할 때는 `docs/` 를 `data/` 폴더까지 통째로 `app/www/` 에 복사한다.

## 구조
```
share-pixel-adventure/
├─ docs/      게임 본체 (index.html 등) — Capacitor webDir = "../docs"
└─ app/       이 폴더 (Capacitor 프로젝트)
    ├─ package.json
    ├─ capacitor.config.json   (appId: com.moduseries.pixeladventure)
    └─ BUILD.md
```

## 사전 준비
- Node.js (LTS), Android Studio + Android SDK + JDK 17(Studio 내장)

## 빌드 절차 (`app/` 폴더에서)
```bat
npm install
npx cap add android
npx cap sync android
npx cap open android
```
Android Studio에서: **Build → Generate Signed Bundle / APK → Android App Bundle**
→ 키스토어 생성(또는 기존 사용) → Release → `.aab` 생성
(결과: `android/app/build/outputs/bundle/release/app-release.aab`)

> `@capacitor/*` 를 `latest` 로 받으므로 현재 Play 요구 target API 를 충족합니다.
> webDir 가 `../docs` (프로젝트 밖)입니다. 만약 CLI가 webDir를 못 찾으면
> `docs/` 내용을 `app/www/` 로 복사하고 `capacitor.config.json` 의 webDir를 `www` 로 바꿔도 됩니다.

## 권장 설정
- 가로 고정: `android/app/src/main/AndroidManifest.xml` 의 MainActivity에 `android:screenOrientation="landscape"`
- 상태바/노치 안전영역: 웹(docs)에서 `viewport-fit=cover` + `env(safe-area-inset-*)` 로
  상단 HUD 버튼이 상태바에 가리지 않게 처리됨(OTA 반영). 만약 설치된 앱의 WebView가
  safe-area inset 을 보고하지 않아 여전히 상태바가 버튼을 덮으면, 네이티브에서
  `@capacitor/status-bar` 로 `StatusBar.setOverlaysWebView({ overlay: false })` 를
  적용하거나, 테마의 `windowLayoutInDisplayCutoutMode` / 상태바 비오버레이로 바꾼다
  (이 변경은 재빌드 필요).
- 아이콘: Android Studio **Image Asset** 에 `../docs/icon-maskable.svg`(또는 PNG) 사용
- 버전: `android/app/build.gradle` 의 `versionCode` / `versionName`

## 광고 (AdMob 보상형)
게임(docs)에는 보상형 광고 버튼 세 가지(전멸 부활 · 직업 다시 고르기 무료 · 상점 골드 받기)와 AdMob 연결 코드가 이미 들어 있다.
버튼은 **앱에 AdMob 플러그인이 들어 있고 광고를 불러왔을 때만** 보인다. 웹 브라우저와 플러그인이 없는 예전 앱에서는 보이지 않는다.
플러그인은 네이티브 코드라 OTA 로는 들어가지 않는다 — **아래 설정 뒤 AAB 를 한 번 다시 빌드·배포**해야 한다.

1. `app/` 에서 `npm install` → `npx cap sync android`
   (`package.json` 에 `@capacitor-community/admob` 가 추가돼 있다. 플러그인 8.x 는 Capacitor 8.5 이상이 필요하다.)
2. `android/app/src/main/AndroidManifest.xml` 의 `<application>` 안에 추가:
   ```xml
   <meta-data
     android:name="com.google.android.gms.ads.APPLICATION_ID"
     android:value="@string/admob_app_id" />
   ```
3. `android/app/src/main/res/values/strings.xml` 에 추가:
   ```xml
   <string name="admob_app_id">ca-app-pub-3940256099942544~3347511713</string>
   ```
   앱 ID 가 없으면 앱이 켜지자마자 종료된다.
4. `versionCode` 를 올리고 AAB 를 다시 만든다.

### 광고 스위치 — 지금은 꺼져 있다 (2026-12-07)

**규칙: 광고는 프로덕션에서만 나간다. 테스트 트랙에서는 구글 시험용 광고조차 띄우지 않는다.**
2026-11-02 에 비공개 테스터의 실광고 탭으로 AdMob 계정이 29일 정지됐다. 한 번 더 걸리면
광고를 아예 못 하게 된다.

이 앱은 OTA(`server.url` → GitHub Pages)라 **테스트 트랙과 프로덕션이 같은 `index.html` 을
받는다.** 빌드 플래그로 못 가르므로 테스트용 AAB 의 UA 에 박은 `MSAdsTest` 토큰으로 가른다
(`capacitor.config.json` 의 `appendUserAgent`). 토큰이 있으면 = 테스트 = 광고 끔.

#### 토큰은 손으로 넣지 말고 스크립트로 (`app/` 에서)

```bat
npm run ads           :: 현재 모드만 출력
npm run ads:test      :: appendUserAgent 에 MSAdsTest 추가 → 광고 끔
npm run ads:real      :: 토큰 제거 → 실광고 (저장소 기본값)
```

- **반드시 `npx cap sync android` 앞에서** 실행한다. sync 가 이 값을 안드로이드 에셋으로 복사한다.
- **테스트 AAB 를 만든 뒤에는 `npm run ads:real` 로 되돌린다.** 안 되돌리면 다음 프로덕션
  빌드가 광고를 안 띄워 수익이 0 이 된다. 여러 번 실행해도 토큰은 중복되지 않고, UA 에 있던
  다른 토큰은 건드리지 않는다.
- 저장소에는 **항상 `real`(토큰 없음) 상태로 커밋**한다.

| 보내는 곳 | 순서 |
|---|---|
| 비공개 테스트 트랙 | `npm run ads:test` → `npx cap sync android` → AAB → **`npm run ads:real`** |
| 프로덕션 | `npm run ads:real` → `npx cap sync android` → AAB |

`docs/index.html` 의 스위치:

```js
const ADMOB_REWARD_REAL='';   // ← 실 보상형 단위 ID
const ADMOB_INTER_REAL ='';   // ← 실 전면 단위 ID
const ADS_ENABLED=false;      // ← 프로덕션 승인 전까지 false
const ADS_ON = ADS_ENABLED && !AD_TRACK_TEST && !!ADMOB_REWARD_REAL;
```

`ADS_ON` 이 false 면 `adMobInit()` 이 첫 줄에서 빠져나가 **SDK 초기화도, 광고 미리 불러오기도
하지 않는다** — 요청 자체가 나가지 않는다. `*_REAL` 이 비어 있으면 `ADS_ENABLED` 를 켜도
광고가 안 나간다. 시험용 ID 가 실수로 프로덕션에 나가는 길을 막아 둔 것이다.

### 켜는 순서 (프로덕션 승인된 뒤에만)

1. Play 프로덕션 승인 → 앱이 스토어에 공개로 뜬다
   (**공개되기 전에는 AdMob 에서 앱을 만들 수 없다** — Add app 의 Google Play 검색에 안 잡힌다)
2. AdMob 콘솔 → 앱 추가(Android, 스토어에서 검색해 연결) → 보상형·전면 단위 생성
   - **검색은 패키지명 말고 Play 주소 전체로 한다.** `com.moduseries.pixeladventure` 로는
     "Can't find your app" 이 뜨지만 `https://play.google.com/store/apps/details?id=...` 로는
     바로 잡힌다(2026-12-10 확인). 갓 공개된 앱일수록 그렇다.
   - 끝나면 **Privacy & messaging → European regulations** 의 동의 메시지에 이 앱을 **직접 추가**한다.
     자동으로 안 들어간다. 빠져 있으면 EEA·영국·스위스에서 광고가 안 나간다.
3. AdMob 자체 심사 2~3일(`Getting ready`, 그동안 노출 제한)
4. 아래 세 곳을 채운다

| 용도 | 지금 값 | 넣는 곳 | 반영 |
|---|---|---|---|
| 앱 ID | `ca-app-pub-9017259597860535~8539209141` ← **아직 빌드에 안 들어감** | `strings.xml` 의 `admob_app_id` | **재빌드 필요** |
| 리워드 단위 | `ca-app-pub-9017259597860535/9735519558` ✅ | `index.html` 의 `ADMOB_REWARD_REAL` | OTA |
| 전면 단위 | `ca-app-pub-9017259597860535/4810495931` ✅ (5회/사용자/일) | `index.html` 의 `ADMOB_INTER_REAL` | OTA |
| 배너 | 쓰지 않음 | — | — |

5. `ADS_ENABLED=true` 로 바꾼다 — **단, 실 앱 ID 가 들어간 AAB 가 프로덕션에 올라간 뒤에만.**
   시험용 앱 ID 가 실린 지금 AAB 상태에서 켜면 실 단위 ID 를 시험용 앱 ID 로 요청하게 돼
   광고도 안 나오고 오류 요청만 쌓인다. 자세한 순서는 [RELEASE-HANDOFF.md](RELEASE-HANDOFF.md).
6. Play Console 의 "광고 포함" 선언과 데이터 보안 양식을 함께 고친다

### 전면광고는 조용할 때만 띄운다 (오클릭 방지)

부의 마지막 대사는 화면 전체를 탭해서 넘긴다. 그 콜백에서 곧바로 전면광고를 띄우면 대사를
넘기려던 손가락이 광고 위로 떨어진다 — 구글이 금지하는 '실수 클릭 유도'다. 같은 사고로
2026-12-05~06 에 갤로그 20.0%, 딱지치기 28.6% 까지 CTR 이 튀었다(정상 0.5~2%).

그래서 `partEndAd()` 는 **화면에 닿아 있는 손가락이 없고 그 뒤로도 800ms 동안 입력이 없을
때만** 띄운다. 기다리는 동안은 `adBusy` 로 게임을 멈춰 둔다. 6초 안에 조용해지지 않으면
광고를 거르고 이야기를 그대로 잇는다. **`window.InterAd.show()` 를 직접 부르지 말 것.**

## 서명 키
⚠️ 키스토어 파일·비밀번호는 **안전하게 백업**(분실 시 업데이트 불가). Play 앱 서명 사용 권장.

## Play Console
- $25 개발자 계정 / AAB 업로드(내부 테스트 → 프로덕션)
- 개인정보처리방침 URL: `https://seungiljang.github.io/share-pixel-adventure/privacy-policy.html`
- 광고: **"예, 광고 포함"** (AdMob 보상형 광고)
- 데이터 보안: **기기 또는 기타 ID 수집·공유(광고 목적, 제3자: Google)** 로 신고한다. AdMob 이 광고 ID·IP·진단 정보를 처리한다 — "수집 없음"으로 두면 정책 위반이다. 선택 항목은 Google 의 「AdMob 데이터 보안 양식 안내」를 따른다
- 대상 연령: 만 13세 이상(13세 미만을 넣으면 가족 정책의 광고 규정이 따로 걸린다)
- 콘텐츠 등급 설문
- 아이콘 512, 피처 그래픽 1024×500, 가로 스크린샷 2장+

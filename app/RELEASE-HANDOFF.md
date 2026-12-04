# 프로덕션(승인용) AAB — 전달 사항

작성: 2026-12-04 · 게임 쪽 담당이 AAB 빌드 담당에게 남기는 글. 빌드 방법 자체는 [BUILD.md](BUILD.md)에 있다.

## 지금 상태
- 게임 본체는 `main` 의 `docs/` 가 최종본이다(커밋 `71eb4b0` 이후). GitHub Pages 에 올라가 있고, 앱은 `server.url` 로 이 주소를 읽는다.
- 그래서 **게임 내용 때문에 AAB 를 다시 빌드할 일은 없다.** 다시 빌드해야 하는 까닭은 아래 "빌드에 들어가야 하는 것"뿐이다.

## 건드리지 말 것
- `capacitor.config.json` 의 `appId`(`com.moduseries.pixeladventure`) · `appName` · `webDir`(`www`) · `server.url`. BUILD.md 의 구조 그림에 적힌 예전 appId 는 낡은 것이다 — 설정 파일이 맞다.
- `docs/` 를 손으로 고치지 않는다. 게임은 개발본에서 `python tools/sync.py` 로만 반영한다.
- 게임 안의 광고 단위 ID(`docs/index.html` 의 `ADMOB_REWARD_ID`)는 게임 쪽 담당이 바꾼다.
- 키스토어·비밀번호는 커밋하지 않는다.

## 빌드에 들어가야 하는 것
1. **AdMob 플러그인** — `@capacitor-community/admob` 가 `package.json` 에 있다. `npm install` → `npx cap sync android`.
2. **AdMob 앱 ID(시험용 그대로)** — `AndroidManifest.xml` 의 `<application>` 안:
   ```xml
   <meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="@string/admob_app_id" />
   ```
   `res/values/strings.xml`:
   ```xml
   <string name="admob_app_id">ca-app-pub-3940256099942544~3347511713</string>
   ```
   **소유자 결정(2026-12-04): 시험용 ID 로 승인을 받고, 스토어에 최종으로 올라간 뒤 실제 ID 로 바꾼다.** 지금 실제 ID 를 넣지 않는다. 이 항목이 없으면 앱이 켜지자마자 꺼진다.
3. **`app/www/` 를 최신 `docs/` 로 채운다** — `docs/` 를 `data/` 폴더까지 통째로 복사한다. 평소에는 `server.url` 에서 읽지만, 내장본이 낡아 있으면 첫 실행 때 네트워크가 없을 경우 옛 게임이 뜬다.
4. **`versionCode` 를 올리고** `versionName` 을 정한다(`android/app/build.gradle`).
5. 가로 고정(`android:screenOrientation="landscape"`), 상태바가 위쪽 버튼을 가리지 않는지 — BUILD.md 의 "권장 설정".
6. 기존 키스토어로 서명한 Release AAB.

## 빌드한 뒤 기기에서 확인할 것
- 첫 화면에 **「새 게임」「이어하기」만** 보인다(「N부부터 시작」「시즌 2 시작」이 보이면 안 된다 — 출시판 스위치).
- 새 게임을 시작하면 첫 장면에 그림(갈라진 하늘과 마을)이 뜬다.
- 전투 배경이 지역마다 다르다(숲에서는 나무, 동굴에서는 바위).
- **시험 광고가 뜬다**: 상점의 「광고 보고 ◆ 받기」, 전멸했을 때의 「광고 보고 다시 일어서기」, 제단의 「광고로 무료」. "Test Ad" 라고 적힌 광고가 나오고, 끝까지 보면 보상이 들어온다. 버튼이 아예 안 보이면 플러그인이나 앱 ID 가 빠진 것이다.
- 비행기 모드로 다시 켜도 게임이 뜬다(한 번 켠 뒤).
- 언어 버튼(A/文)으로 한국어 → English → 日本語 가 바뀐다.

## Play Console (승인 신청 전에)
- **광고: "예, 광고 포함"**
- **데이터 보안: 기기 또는 기타 ID 를 수집·공유(광고 목적, 제3자 Google)** — "수집 없음"으로 두면 정책 위반이다.
- 대상 연령: 만 13세 이상.
- 개인정보처리방침 URL: `https://seungiljang.github.io/share-pixel-adventure/privacy-policy.html` (2026-12-02 에 광고 내용으로 고쳐 올렸다. 주소는 그대로다.)
- **스크린샷을 다시 찍어야 한다.** `store-assets/` 의 전투·들판 스크린샷은 전투 배경과 마물 그림이 바뀌기 전의 것이다.
- 심사 메모에 적을 만한 것: 로그인·결제 없음 / 게임 데이터는 GitHub Pages 에서 내려받고 한 번 받으면 오프라인에서도 된다 / 광고는 이용자가 버튼을 눌렀을 때만 나오는 보상형뿐이다.
- 새 개인 개발자 계정(2023-11-13 이후)이면 비공개 테스트 12명·14일 조건이 프로덕션 신청 전에 걸린다 — 계정 상태를 확인할 것.

## 지난 AAB 이후 게임에서 바뀐 것 (출시 노트용)
- 이야기를 끝낸 뒤 열리는 숨은 던전(다섯 층)과 보물 지도 여섯 장
- 지역마다 다른 전투 배경, 마물·보스 그림 전면 교체, 이야기 고비의 장면 그림
- 1부가 끝나면 첫 화면으로 나가지 않고 바로 2부로, 2부에서 3부로 이어짐
- 열매를 여러 개 한꺼번에 사고 쓰기, 하나뿐인 장비도 팔기, 파티 화면 글자 겹침 수정
- 보상형 광고 세 자리(전멸 부활 · 직업 다시 고르기 무료 · 상점 골드)
- 영어·일본어

## 승인 뒤에 할 일(지금은 하지 않는다)
- 실제 AdMob ID 두 개로 바꾸기: 앱 ID 는 `strings.xml`(AAB 재빌드), 광고 단위 ID 는 게임 쪽(재빌드 없이 반영).

# 모두의 픽셀모험 — App Store 제출 자료 (iOS 1.0)

> App Store Connect 앱 ID `6845894584` · 번들 ID `com.moduseries.pixeladventure` · 버전 1.0 (빌드 1)
> 이 빌드는 게임을 GitHub Pages 에서 읽는다(OTA). 광고 SDK(AdMob)가 들어 있지만 **iOS 에서는 광고가 꺼져 있다**(`ADS_IOS_ENABLED=false`).
> ⚠️ 표시는 직접 확인하거나 채워야 하는 값.

## 1. 올리기 전 체크리스트

- [ ] `app/BUILD-IOS.md` 대로 `app/ios/` 가 만들어져 있는지 확인 (가로 고정, AdMob 앱 ID, SKAdNetwork 50개)
- [ ] Xcode ▸ Settings ▸ Accounts 에 Apple 계정 로그인 (Team `QNURT5NDS4`)
- [ ] `npx cap open ios` → 대상 "Any iOS Device" → Product ▸ Archive → Distribute App ▸ App Store Connect
- [ ] 업로드 후 10~30분 뒤 버전 페이지 "빌드"에서 빌드 선택
- [ ] 아래 2~6번 내용을 버전 페이지에 입력
- [ ] 스크린샷 올리기(7번)
- [ ] 앱 개인정보 처리 방식(8번)·연령 등급(9번)·가격(무료)·배포 국가 설정
- [ ] "로그인 필요" 체크 **해제**
- [ ] EU에 배포하려면 계정의 거래자 자격 여부(DSA) 먼저 제출 — 안 하면 EU 지역을 빼고 제출
- [ ] 출시 방식: 승인 후 **자동 출시**
- [ ] "심사에 추가" → **"심사를 위해 제출"까지 눌러야** 심사가 시작됨
- [ ] **승인·게시된 뒤**: 개발본 `index.html` 의 `ADS_IOS_ENABLED=true` → `python tools/sync.py` → 푸시. AdMob 콘솔에서 iOS 앱에 스토어(앱 ID `6845894584`) 연결. 8번의 개인정보 항목도 그때 다시 맞춘다.

## 2. 앱 정보

| 항목 | 값 |
|---|---|
| 이름(30자) | 모두의 픽셀모험 |
| 부제(30자) | 세 봉인을 되살리는 턴제 픽셀 RPG ⚠️ (앱 기록에는 비워 둔 상태 — 넣을지 결정) |
| 기본 언어 | 한국어 |
| 카테고리 | 게임 ▸ 롤플레잉 (보조: 게임 ▸ 어드벤처) |
| 저작권 | ⚠️ `2026 모두의시리즈` (계정 표시 이름과 맞는지 확인) |
| 지원 URL | ⚠️ 문의를 받을 수 있는 페이지 필요. 임시로 개인정보처리방침 페이지(문의 메일이 적혀 있음)를 쓸 수 있다 |
| 개인정보 처리방침 URL | `https://seungiljang.github.io/share-pixel-adventure/privacy-policy.html` |
| 마케팅 URL | 비워도 됨 |

## 3. 한국어

### 프로모션 텍스트 (170자)
갈라진 하늘 아래, 대륙 아르겐의 세 봉인을 되살리는 모험. 동료를 모으고 장비를 갖춰 숲과 동굴, 신전의 수호물에 맞서세요. 손으로 찍은 픽셀과 합성 음악으로 만든 턴제 RPG.

### 키워드 (100자, 쉼표로 구분·띄어쓰기 없음)
RPG,픽셀,턴제,롤플레잉,모험,도트,레트로,던전,보스,파티,전직,판타지,스토리,오프라인,싱글

### 설명
세 봉인이 깨지고, 하늘이 갈라졌습니다.
모두의 픽셀모험은 대륙 아르겐의 봉인을 되살려 여명을 되찾는 턴제 픽셀 RPG입니다.

고향 마을을 떠난 테리와 동료들을 이끌고 숲과 동굴, 고원과 신전을 지나 균열의 끝까지 나아가세요. 화면을 드래그해 걷고, 버튼을 눌러 싸우는 간단한 조작으로 옛 RPG의 맛을 그대로 담았습니다.

■ 전투
· 공격·스킬·아이템·방어를 고르는 턴제 전투
· 동료가 차례로 합류하는 파티
· 지역마다 다른 마물과 봉인을 지키는 보스
· 자동 전투와 배속

■ 모험
· 마을·숲·동굴·고원·신전·균열로 이어지는 지역
· 함정·스위치·봉인문이 있는 던전 퍼즐
· 이야기를 끝낸 뒤 열리는 숨은 던전과 보물 지도
· 여러 부로 이어지는 이야기

■ 성장
· 상점과 전리품으로 갖추는 장비
· 레벨 업으로 배우는 스킬과 전직
· 제단에서 회복하고 저장

로그인도 결제도 없습니다. 세이브는 기기에 저장됩니다.
처음 실행할 때 게임 데이터를 내려받으며, 그 뒤에는 인터넷 없이도 즐길 수 있습니다.
한국어·영어·일본어를 지원합니다.

캐릭터·마물·그림·음악·이야기 모두 오리지널 창작물입니다.

### 이 버전의 새로운 기능
첫 출시입니다.

## 4. English (U.S.)

**Name:** Everyone's Pixel Adventure
**Subtitle:** A turn-based pixel RPG

**Promotional text:**
The sky has cracked over the land of Argen. Gather companions, gear up and face the guardians of forest, cave and temple to restore the three seals in this turn-based pixel RPG.

**Keywords:**
RPG,pixel,turn-based,adventure,retro,dungeon,boss,party,fantasy,story,offline,single player,JRPG

**Description:**
Three seals have broken, and the sky has split apart.
Everyone's Pixel Adventure is a turn-based pixel RPG about restoring the seals of Argen and bringing back the dawn.

Lead Terry and his companions out of their home village, through forest and cave, highland and temple, to the edge of the rift. Drag to walk, tap to fight — simple controls with the feel of a classic RPG.

■ Battle
· Turn-based combat: attack, skill, item, defend
· A party that grows as companions join
· Different monsters in every region and bosses guarding each seal
· Auto battle and speed-up

■ Adventure
· Village, forest, cave, highland, temple and rift
· Dungeon puzzles with traps, switches and sealed doors
· A hidden dungeon and treasure maps after the story
· A story told across several parts

■ Growth
· Gear from shops and loot
· New skills and job changes as you level up
· Rest and save at altars

No sign-in, no purchases. Your save stays on your device.
Game data is downloaded on first launch; after that you can play offline.
Available in Korean, English and Japanese.

All characters, monsters, art, music and story are original.

## 5. 日本語

**名前:** みんなのピクセル冒険
**サブタイトル:** 三つの封印をめぐるターン制RPG

**プロモーションテキスト:**
空が裂けた大陸アルゲン。仲間を集め、装備を整え、森・洞窟・神殿の守護者に挑んで三つの封印をよみがえらせよう。ドット絵のターン制RPG。

**キーワード:**
RPG,ドット,ピクセル,ターン制,冒険,レトロ,ダンジョン,ボス,パーティ,転職,ファンタジー,オフライン

**説明:**
三つの封印が破れ、空が裂けました。
みんなのピクセル冒険は、大陸アルゲンの封印をよみがえらせて夜明けを取り戻すターン制ピクセルRPGです。

故郷の村を出たテリーと仲間たちを率いて、森と洞窟、高原と神殿を抜け、裂け目の果てへ。画面をドラッグして歩き、ボタンをタップして戦う、昔ながらのRPGです。

■ バトル
· 攻撃・スキル・アイテム・防御を選ぶターン制バトル
· 仲間が順に加わるパーティ
· 地域ごとに違う魔物と、封印を守るボス
· オートバトルと倍速

■ 冒険
· 村・森・洞窟・高原・神殿・裂け目
· 罠・スイッチ・封印の扉があるダンジョン
· クリア後に開く隠しダンジョンと宝の地図
· 複数の部にわたる物語

■ 育成
· 店と戦利品でそろえる装備
· レベルアップで覚えるスキルと転職
· 祭壇で回復とセーブ

ログインも課金もありません。セーブは端末に保存されます。
初回起動時にゲームデータをダウンロードし、その後はオフラインでも遊べます。
韓国語・英語・日本語に対応しています。

## 6. 심사 메모 (App Review Information)

- 로그인 필요: **아니요**
- 연락처: ⚠️ 이름·전화번호·이메일 입력
- 메모(영문으로 넣는다):

```
This is a single-player turn-based RPG. No account, sign-in or in-app purchase is required.

The game content (HTML5 canvas game) is loaded from our own site,
https://seungiljang.github.io/share-pixel-adventure/ , and cached, so the app
keeps working offline after the first launch. A bundled copy is also included in the app.

The Google Mobile Ads SDK is included, but ads are switched off on iOS in this version:
no ad requests are made and no ads are shown. The app does not track users and does not
show the App Tracking Transparency prompt.

Controls: drag anywhere on the field to walk, tap buttons to fight and open menus.
Language can be changed with the "A/文" button on the title screen (Korean, English, Japanese).
```

## 7. 스크린샷

`store-assets/ios/` 에 있다. 2026-12-11 시뮬레이터에서 찍은 실제 화면이다(가로).

| 슬롯 | 폴더 | 크기 | 장면 |
|---|---|---|---|
| iPhone 6.9" | `iphone-6.9/` | 2868×1320 | 1 타이틀 · 2 마을 · 3 전투 · 4 숲 |
| iPad 13" | `ipad-13/` | 2752×2064 | 1 타이틀 · 2 마을 · 3 전투 · 4 숲 |

- 전부 게임 초반 장면이다. 보스전·동굴·장비 화면을 더하면 더 좋다(최대 10장).
- 영어·일본어 현지화에 따로 올리지 않으면 한국어 스크린샷이 그대로 쓰인다.

## 8. 앱 개인정보 처리 방식

**1.0 (iOS 광고 꺼짐)**: 광고 요청이 나가지 않는다. 다만 Google Mobile Ads SDK 가 들어 있고 초기화되지는 않는다
(`ADS_ON` 이 false 면 `initialize()` 를 부르지 않는다).
- ⚠️ 가장 안전한 신고: **"데이터를 수집함" → 식별자 ▸ 기기 ID, 사용 데이터 ▸ 광고 데이터 / 목적: 제3자 광고 / 사용자와 연결되지 않음 / 추적에 사용: 아니요.**
  광고를 켠 뒤에 다시 고칠 필요가 없고, 개인정보처리방침의 내용과도 맞는다.
- "수집 안 함"으로 내고 광고를 켤 때 바꾸는 방법도 있지만, 켜는 것은 앱 업데이트 없이 이루어지므로 잊기 쉽다.

## 9. 연령 등급

- 만화 또는 판타지 폭력: **드물게/약함** (턴제 전투, 피·잔혹 표현 없음)
- 그 외 항목: 없음
- 무제한 웹 접근: 아니요 / 도박: 아니요 / 사용자 생성 콘텐츠: 아니요
- 광고 포함 여부를 묻는 항목이 있으면: ⚠️ 1.0 은 광고가 나오지 않지만 출시 뒤 켤 예정이므로 "예"로 답해 둔다

## 10. 알려진 위험

- **원격에서 게임을 읽는 구조**: 심사에서 "웹사이트를 감싼 앱"(가이드라인 4.2)으로 볼 수 있다. 반려되면 `capacitor.config.json` 의 `server.url` 을
  iOS 에서만 빼고 내장본(`app/www/`)으로 돌리는 것이 대안이다(그 경우 게임을 고칠 때마다 앱 업데이트가 필요하다).
- **시즌 2 열기**: 시즌 1을 끝내면 첫 화면에 「▶ 광고 보고 시즌 2 열기」가 나온다. iOS 에서 광고가 꺼져 있는 동안은 웹과 같이
  광고 없이 바로 열리지만 **버튼 글자는 "광고 보고"로 남는다.** 심사 메모의 "광고 없음"과 어긋나 보일 수 있으니, 제출 전에 글자를 바꾸는 것이 좋다(번역 묶음도 함께 고쳐야 한다).
- **iPad 세로**: 기기를 세로로 들면 앱이 화면 가운데 가로 띠로 표시된다(iPadOS 26). 가로로 돌리면 꽉 찬다.
- **iPad 상태바**: 가로 화면 위쪽에 시계·배터리가 게임 위에 겹쳐 보인다.

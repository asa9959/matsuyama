# 마쓰야마 가족여행

[운영 사이트](https://matsuyama.web.app/) · 2027년 1월 6일~10일

## 데이터

운영 도메인에서 Firestore를 사용합니다. 로컬 파일과 다른 호스트에서는 기기에만 저장됩니다. 로컬 변경은 자동으로 공유되지 않습니다. 식당은 공유 목록을 불러오기 전에는 내장된 22곳을 보여주고, 연결되면 운영 목록을 우선합니다.

로그인 없이 편집할 수 있으므로 개인 연락처, 예약번호, 탑승자 정보는 기록하지 마세요. #admin은 이 기기에 복원 메뉴를 표시하는 설정입니다. 공개 규칙에서는 누구나 백업을 읽고 쓸 수 있습니다. 앱을 열고 공유 데이터 동기화가 끝나면 그날 첫 자동 백업을 만듭니다. 이전 형식의 백업에 없는 체크 상태와 추가 항목은 복원 시 그대로 둡니다.

## 배포

1. 배포할 때 sw.js의 matsuyama-vN을 1 올립니다. 이 버전은 v31입니다.
2. Node.js에서 Playwright 설치 후 저장소 루트에서 아래 명령으로 테스트합니다. 외부 요청은 가로채므로 운영 데이터는 변경되지 않습니다.

   ```sh
   npm install --no-save --package-lock=false playwright
   npx playwright install chromium
   node .github/smoke.cjs
   ```

3. main에 push하면 GitHub Actions가 FIREBASE_SERVICE_ACCOUNT 시크릿을 사용해 Hosting만 배포합니다. 서비스 계정 키 파일을 저장소에 넣지 마세요.
4. Firestore 규칙은 별도 적용합니다. 기존 규칙을 먼저 비교하세요. firestore.rules는 지정된 8개 컬렉션에서 한국·일본 시간 2027년 12월 31일까지만 읽기와 쓰기를 허용합니다.

   ```sh
   npx firebase-tools deploy --only firestore:rules --project matsuyama-trip-cc3a0
   ```

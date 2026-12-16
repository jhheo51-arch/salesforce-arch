# 학습실 호스팅과 유지

## 기본 공개 주소

[Salesforce Arch GitHub Pages 학습실](https://jhheo51-arch.github.io/salesforce-arch/crm-sql-lab/learning-room/dist/)

GitHub Pages는 master 브랜치의 정적 HTML, CSS와 JavaScript를 제공합니다. SQL은 브라우저 SQLite에서 실행됩니다. 서버 계정, API 키, 개인 기록 동기화는 사용하지 않습니다.

## 기록과 백업

풀이와 메모는 현재 브라우저의 저장 공간에 남습니다. GitHub나 Salesforce 계정으로 자동 전송되지 않습니다. 다른 기기로 옮기거나 보관하려면 학습실에서 JSON 백업을 내려받아 보관하고, 새 브라우저에서 가져온 뒤 코드와 메모가 있는지 확인합니다.

저장 공간을 지우거나 다른 주소를 사용할 때는 먼저 백업 파일을 만듭니다. 가져오기는 기존 기록을 덮어쓰지 않으며, 같은 문제 기록을 자동 병합하지 않습니다.

## 원본과 배포 파일

| 경로 | 역할 |
|---|---|
| crm-sql-lab/learning-room/ | 수정 원본과 생성 스크립트 |
| crm-sql-lab/learning-room/dist/ | GitHub Pages가 제공하는 정적 파일 |
| 현재 브라우저 | 개인 풀이, 메모와 시도 기록 |
| 내려받은 JSON | 학습 기록의 수동 백업과 이동 |

개인 학습 기록은 소스 저장소와 배포 파일에 포함하지 않습니다.

## 자료 갱신

저장소 루트에서 자료를 수정한 뒤 아래 명령으로 생성 자료와 회귀 검사를 실행합니다.

```powershell
python crm-sql-lab/learning-room/build.py
python crm-sql-lab/advanced/check_materials.py
node crm-sql-lab/learning-room/test-sql.cjs
node crm-sql-lab/learning-room/test-beginner.cjs
node crm-sql-lab/learning-room/test-storage.cjs
```

원본과 dist를 함께 변경사항에 포함하고, GitHub Pages 빌드가 완료된 뒤 공개 학습실에서 첫 연습과 SQL 실행을 확인합니다. 실제 수동 실행 결과는 검증 기록에 남깁니다.

## 사용 제한

- 내용과 예시 고객은 가상입니다.
- SOQL/Apex 과제는 Salesforce 교육 조직에서 학습자가 직접 실행합니다.
- 진도와 풀이 기록은 브라우저에만 저장됩니다.
- GitHub Pages 호스팅은 정적 학습 화면을 제공하며 서비스 가용성을 보장하지 않습니다.

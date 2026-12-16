# Salesforce 네이티브 학습실 확장 설계

**상태: 설계 문서만 존재합니다. LWC/Apex 학습실, Salesforce 자동 채점, 클라우드 진도 저장은 아직 구현하지 않았습니다.**

## 비전

현재 학습실의 단계별 설명, 직접 실행, 오답 비교, 재도전과 증거 저장 흐름을 유지하면서 Salesforce 플랫폼 안에서 학습할 선택 경로를 추가합니다. 기존 브라우저 SQLite 학습실은 계속 사용할 수 있어야 합니다.

## 실행 환경 경계

- SQL 001~070은 현재 브라우저의 SQLite 실행기에서 실행합니다. 이 실행기를 Salesforce Apex로 옮기지 않습니다.
- Salesforce 네이티브 과정은 SOQL/Apex 학습, 안전한 가상 CRM 실습, 과제 상태와 학습 기록을 맡는 방향입니다.
- SOQL과 SQL은 다른 언어입니다. Salesforce에서 임의 관계형 SQL을 실행한다고 설명하지 않습니다.
- 학습자가 입력한 임의 Apex나 임의 DML을 서버에서 실행하는 기능을 만들지 않습니다. 승인된 문제와 통제된 시험 자료 안에서만 평가 방법을 설계합니다.

## 목표 구조

현재와 미래의 경로를 다음처럼 나눕니다.

- crm-sql-lab/learning-room/ — 현재 브라우저 SQLite 학습실
- crm-sql-lab/bootcamp-100/ — 현재 SQL/SOQL/Apex 과정과 로컬 실습 자료
- crm-sql-lab/advanced/ — 현재 심화 과정과 프로젝트 명세
- crm-sql-lab/salesforce/ — 미래 Salesforce DX 패키지
  - sfdx-project.json
  - manifest/package.xml
  - force-app/main/default/lwc/studyRoom/
  - force-app/main/default/classes/StudyRoomController.cls
  - force-app/main/default/classes/StudyRoomControllerTest.cls
  - force-app/main/default/customMetadata/StudyExercise__mdt
  - force-app/main/default/objects/StudyProgress__c/
  - force-app/main/default/permissionsets/StudyRoomLearner.permissionset-meta.xml

이 트리는 제안 구조입니다. 빈 메타데이터 파일이나 실행 코드를 미리 만들어 구현 완료처럼 보이게 하지 않습니다. 현재 일부 Apex 학습 예제는 bootcamp-100/salesforce/에 남아 있으며 교육 과정 자료로 유지합니다.

## 책임 분리

| 구성 | 미래 역할 | 경계 |
|---|---|---|
| LWC studyRoom | 학습 경로, 문제 안내, 제출 상태, 오답과 이력 화면 | 현재 브라우저 SQL 흐름을 깨뜨리지 않고 독립 화면으로 제공 |
| Apex StudyRoomController | 허용된 학습 항목 조회, 학습 진도와 메모 저장, 권한 확인 | 임의 코드 실행 금지. 사용자와 과제 ID, 데이터 접근을 서버에서 재검증 |
| Custom Metadata | 읽기 전용 단원 및 과제 카탈로그 | 실사용자 입력 또는 비밀값 저장 금지 |
| StudyProgress__c | 사용자별 진도와 검토 가능한 제출 이력 | 소유자 권한, 공유 규칙, 보존 및 삭제 정책을 먼저 정의 |
| Permission Set | 학습자에게 필요한 최소 객체·필드·Apex 접근 부여 | 관리자 권한을 학습자에게 부여하지 않음 |

## 구현 순서와 수용 증거

1. **범위와 권한 계약** — 익명 학습실과 로그인 학습실의 차이, 데이터 소유권, 제출물 보존 및 삭제 규칙을 결정합니다.
2. **Salesforce DX 골격** — 프로젝트 설정, 최소 메타데이터, 권한 집합과 배포 가능한 빈 화면을 만듭니다. 현재 학습실은 계속 동작해야 합니다.
3. **읽기 전용 LWC** — 카탈로그와 단원 내용을 표시합니다. 접근성, 모바일 화면, 로딩·오류·권한 부족 상태를 확인합니다.
4. **Apex 진도 저장** — 사용자 소유권, CRUD/FLS, 공유, 잘못된 입력, 중복 제출과 동시 수정 처리를 검증하고 사용자별 기록을 저장합니다.
5. **연습 결과 연결** — 브라우저 SQLite SQL 엔진은 기존 경계에서 유지합니다. Salesforce 안에서는 승인한 SOQL/Apex 교육 문제의 입력, 안전한 검토, 로그 증거 흐름을 별도로 검증합니다.

각 단계는 Apex 단위 검사와 LWC 테스트, Developer Edition의 실제 배포·실행, 권한별 확인 기록이 준비된 뒤에만 완료로 표시합니다. 계획 문서만으로 LWC/Apex 통합이 완료됐다고 표현하지 않습니다.

## 현재 학습실로 돌아가기

- [학습실 전체 안내](../README.md)
- [통합 학습 흐름](../STUDY-FLOW.md)
- [브라우저 학습실의 구현과 검증 범위](../learning-room/README.md)
- [SOQL/Apex 100문제 과정](../bootcamp-100/README.md)

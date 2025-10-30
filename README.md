# Photo Album Management API

사진첩 관리를 위한 RESTful API 서버입니다. Node.js, TypeScript, Express, SQLite로 구현되었습니다.

## 기능

- 앨범 CRUD (생성, 조회, 수정, 삭제)
- 사진 업로드 및 관리
- 태그 기반 사진 검색
- 파일 업로드 처리 (JPEG, PNG, GIF, WebP)
- SQLite 데이터베이스
- RESTful API 설계

## 기술 스택

- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express
- **Database**: SQLite3
- **File Upload**: Multer
- **ID Generation**: UUID

## 프로젝트 구조

```
AI-Starter2/
├── src/
│   ├── controllers/       # API 컨트롤러
│   │   ├── AlbumController.ts
│   │   └── PhotoController.ts
│   ├── database/          # 데이터베이스 설정
│   │   ├── connection.ts
│   │   └── schema.ts
│   ├── middleware/        # Express 미들웨어
│   │   └── upload.ts
│   ├── models/            # 데이터 모델
│   │   ├── Album.ts
│   │   └── Photo.ts
│   ├── repositories/      # 데이터 액세스 레이어
│   │   ├── AlbumRepository.ts
│   │   └── PhotoRepository.ts
│   ├── routes/            # API 라우트
│   │   ├── albumRoutes.ts
│   │   ├── photoRoutes.ts
│   │   └── index.ts
│   ├── services/          # 비즈니스 로직
│   │   ├── AlbumService.ts
│   │   └── PhotoService.ts
│   ├── app.ts             # Express 앱 설정
│   └── index.ts           # 서버 진입점
├── uploads/               # 업로드된 파일 저장
├── data/                  # SQLite 데이터베이스 파일
└── package.json
```

## 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env.example` 파일을 `.env`로 복사하고 필요한 값을 설정합니다:

```bash
cp .env.example .env
```

```env
PORT=3000
NODE_ENV=development
DATABASE_PATH=./data/photo-album.db
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=10485760
```

### 3. 개발 서버 실행

```bash
npm run dev
```

### 4. 빌드

```bash
npm run build
```

### 5. 프로덕션 실행

```bash
npm start
```

## API 엔드포인트

### 앨범 (Albums)

#### 모든 앨범 조회
```http
GET /api/albums
```

**응답 예시:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "name": "여행 사진",
      "description": "2024년 제주도 여행",
      "cover_photo_id": null,
      "created_at": "2024-01-01T00:00:00.000Z",
      "updated_at": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

#### 앨범 상세 조회
```http
GET /api/albums/:id
```

**응답 예시:**
```json
{
  "success": true,
  "data": {
    "album": {
      "id": "uuid",
      "name": "여행 사진",
      "description": "2024년 제주도 여행",
      "cover_photo_id": null,
      "created_at": "2024-01-01T00:00:00.000Z",
      "updated_at": "2024-01-01T00:00:00.000Z"
    },
    "photoCount": 15
  }
}
```

#### 앨범 생성
```http
POST /api/albums
Content-Type: application/json

{
  "name": "여행 사진",
  "description": "2024년 제주도 여행"
}
```

#### 앨범 수정
```http
PUT /api/albums/:id
Content-Type: application/json

{
  "name": "수정된 앨범 이름",
  "description": "수정된 설명"
}
```

#### 앨범 삭제
```http
DELETE /api/albums/:id
```

### 사진 (Photos)

#### 모든 사진 조회
```http
GET /api/photos
GET /api/photos?album_id=uuid  # 특정 앨범의 사진만 조회
```

#### 사진 상세 조회
```http
GET /api/photos/:id
```

#### 사진 업로드
```http
POST /api/photos
Content-Type: multipart/form-data

album_id: uuid
photo: [파일]
tags: ["태그1", "태그2"]  # JSON 문자열
description: "사진 설명"
```

**cURL 예시:**
```bash
curl -X POST http://localhost:3000/api/photos \
  -F "album_id=your-album-id" \
  -F "photo=@/path/to/image.jpg" \
  -F "tags=[\"여행\",\"제주도\"]" \
  -F "description=성산일출봉"
```

#### 사진 수정
```http
PUT /api/photos/:id
Content-Type: application/json

{
  "tags": ["새태그1", "새태그2"],
  "description": "수정된 설명"
}
```

#### 사진 삭제
```http
DELETE /api/photos/:id
```

#### 태그로 사진 검색
```http
GET /api/photos/search?tags=태그1,태그2
```

### Health Check

```http
GET /health
```

## 데이터베이스 스키마

### Albums 테이블
| 컬럼 | 타입 | 설명 |
|------|------|------|
| id | TEXT | Primary Key (UUID) |
| name | TEXT | 앨범 이름 (필수) |
| description | TEXT | 앨범 설명 |
| cover_photo_id | TEXT | 커버 사진 ID |
| created_at | TEXT | 생성 시간 (ISO 8601) |
| updated_at | TEXT | 수정 시간 (ISO 8601) |

### Photos 테이블
| 컬럼 | 타입 | 설명 |
|------|------|------|
| id | TEXT | Primary Key (UUID) |
| album_id | TEXT | Foreign Key → albums(id) |
| filename | TEXT | 저장된 파일명 |
| original_name | TEXT | 원본 파일명 |
| file_path | TEXT | 파일 경로 |
| mime_type | TEXT | MIME 타입 |
| size | INTEGER | 파일 크기 (bytes) |
| width | INTEGER | 이미지 너비 |
| height | INTEGER | 이미지 높이 |
| tags | TEXT | 태그 (JSON 배열) |
| description | TEXT | 사진 설명 |
| created_at | TEXT | 생성 시간 (ISO 8601) |
| updated_at | TEXT | 수정 시간 (ISO 8601) |

## 파일 업로드 제한

- **지원 형식**: JPEG, JPG, PNG, GIF, WebP
- **최대 파일 크기**: 10MB (환경 변수로 조정 가능)
- **저장 위치**: `./uploads/` (환경 변수로 조정 가능)

## 개발

### TypeScript 컴파일
```bash
npm run build
```

### 개발 모드 (핫 리로드)
```bash
npm run dev
```

### 린트
```bash
npm run lint
```

## 라이센스

MIT

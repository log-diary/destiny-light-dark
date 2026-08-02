# DESTINY II — 빛과 어둠의 연대기

Destiny 2의 세계와 서사를 담은 반응형 한국어 팬 사이트입니다. Next.js 정적 내보내기와 GitHub Actions를 사용해 GitHub Pages에 자동 배포됩니다.

## GitHub Pages 배포

1. 이 프로젝트를 GitHub 저장소의 `main` 브랜치에 푸시합니다.
2. 저장소의 **Settings → Pages**로 이동합니다.
3. **Build and deployment → Source**를 **GitHub Actions**로 선택합니다.
4. **Actions** 탭에서 `Deploy Destiny II site to GitHub Pages` 작업이 완료될 때까지 기다립니다.

일반 저장소의 주소는 `https://사용자명.github.io/저장소명/`입니다. 저장소 이름이 `사용자명.github.io`라면 루트 주소 `https://사용자명.github.io/`에 배포됩니다. 저장소 경로는 배포 과정에서 자동으로 적용됩니다.

## 로컬 실행

```bash
npm ci
npm run dev
```

정적 결과물 확인:

```bash
npm run build
```

빌드 결과는 `out/`에 생성됩니다.

## 안내

이 사이트는 비공식 팬 프로젝트입니다. Destiny 2 및 관련 명칭은 Bungie, Inc.의 자산입니다.

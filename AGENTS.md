# 프로젝트 작업 규칙

코드 작업을 시작하기 전에 이 문서를 읽고 기존 파일과 설정을 확인합니다. 요청을 충족하는 데 필요한 부분만 수정합니다.

1. HTML, CSS, JavaScript는 각각 분리된 파일에 작성합니다.
2. `index.html`과 `vite.config.js` 등 설정 파일은 프로젝트 루트에 둡니다. 애플리케이션의 CSS와 JavaScript 파일은 `src/`에 둡니다.
3. 루트의 `index.html`에서 JavaScript 진입 파일을 `type="module"`로 연결합니다. CSS는 JavaScript 진입 파일에서 `import`하여 Vite 빌드에 포함합니다.
4. 외부 JavaScript 라이브러리는 `npm install`로 설치하고 모듈로 `import`합니다. CDN 방식은 사용하지 않습니다.

## 빌드 및 Netlify 배포

Vite의 기본 진입점인 루트의 `index.html`과 기본 빌드 출력 폴더인 `dist/`를 사용합니다. 로컬에서 `npm run build`로 빌드를 확인합니다.

GitHub 저장소를 Netlify에 연결한 뒤 다음 값을 사용합니다.

| Netlify 설정 | 값 |
| --- | --- |
| Build command | `npm run build` |
| Publish directory | `dist` |

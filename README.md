# olpark-hamkke-demo

올림픽공원 수영장 온라인 수강신청 화면 중 **함께수영 창구 시연** 페이지를 정적 HTML로 재현한 데모예요. 서버 없이 브라우저만으로 동작해요.

**라이브**: https://se0taeh0.github.io/olpark-hamkke-demo/

## 화면
- `index.html` — 수강신청 메인(홈) 화면
- `hamkke.html` — 함께수영 창구 시연 화면 (공지·안내 데이터는 `assets/js/data.js`)

## 로컬 실행
```bash
git clone https://github.com/Se0taeh0/olpark-hamkke-demo.git
cd olpark-hamkke-demo
python3 -m http.server 8000   # http://localhost:8000
```

## 폴더 구조
```
.
├── index.html, hamkke.html   # 페이지
├── favicon.ico, .nojekyll    # GitHub Pages용
└── assets/
    ├── css/     # 공통 스타일(reset·variable·common·main·modal·font) + hamkke.css
    ├── js/      # common-demo.js, data.js, hamkke.js
    ├── font/    # Pretendard woff
    └── images/  # 아이콘(ico)·공통(common)·메인/서브 페이지 이미지
```

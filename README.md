> npm create vite@latest my-leeflix -- --template react-ts

> npm install -D tailwindcss @tailwindcss/vite

> npm install react-router-dom   


🚀 Leeflix 프로젝트 기초 세팅 (Step-by-Step)
1단계: 프로젝트 생성 및 폴더 진입
터미널에서 새 프로젝트를 만들고 해당 폴더로 들어갑니다.

Bash
npm create vite@latest my-leeflix -- --template react-ts
cd my-leeflix

2단계: 필수 패키지 설치
리액트 기본 라이브러리와 라우터, Tailwind CSS v4를 설치합니다.

Bash
# 기본 모듈 설치
npm install

# React Router 설치
npm install react-router-dom

# Tailwind v4 및 Vite 플러그인 설치
npm install -D tailwindcss @tailwindcss/vite
3단계: 환경 설정 (Vite & CSS)
vite.config.ts 수정: Tailwind 플러그인을 활성화합니다.

TypeScript
import tailwindcss from '@tailwindcss/vite'
// ... 플러그인 배열에 tailwindcss() 추가
src/index.css 수정: 기존 내용을 다 지우고 딱 한 줄만 남깁니다.

CSS
@import "tailwindcss";
4단계: 라우터 연결 (메인 진입점)
src/main.tsx 파일에서 앱을 BrowserRouter로 감싸서 라우팅 시스템이 작동하게 합니다.

TypeScript
import { BrowserRouter } from 'react-router-dom'
// ... createRoot 내부를 <BrowserRouter><App /></BrowserRouter>로 감싸기
5단계: 페이지 구현 및 이동
src/App.tsx에서 Routes, Route, Link를 사용하여 페이지를 정의하고 이동 기능을 넣습니다.

Routes: 어떤 주소에서 어떤 화면을 보여줄지 결정.

Link: 페이지 전체 새로고침 없이 화면을 이동.
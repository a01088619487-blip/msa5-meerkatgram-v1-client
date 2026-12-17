import { createRouter, createWebHistory } from "vue-router";
import CustomError from "../pages/errors/CustomError.vue";
import PostIndex from "../pages/posts/PostIndex.vue";
import SignUp from "../pages/users/SignUp.vue";
import Login from "../pages/auth/Login.vue";
import PostShow from "../pages/posts/PostShow.vue";

// ui를 나타내는게 아니라 어떤 컴포넌트를 연결할것인지 만드는거 로직적인 그래서 vue파일로 만드는게 아니라고함.
const routes = [
  {
    path: '/',
    // component: PostIndex, 가 아닌
    redirect: '/posts' //재연결할 path를 지정함 //기본으로 이제 게시글목록으로 들어오게 할수있음!  => `path`로 설정된 경로로 이동할 때, `redirect`에 설정도니 경로로 재연결 시켜주는 속성
  },
  // ---------------
  // 인증 관련
  // ---------------
  {
    path: '/login',
    component: Login,
  },
  // ---------------
  // 유저 관련
  // ---------------
  {
    path : '/sign-up',
    component: SignUp,
  },
  // ---------------
  // 게시글 관련
  // ---------------
  {                 // 게시글 목록
    path: '/posts', // localhost로 접속하는 경로  => 라우팅 경로 설정 
    component: PostIndex, // 어느한 경로로 왔을때 연결한 컴포넌트로 출력 => 해당 경로로 이동할 때 렌더링할 컴포넌트 지정
    //자동경로가 안뜨면 단축키 ctrl + sapce 해야함!
  },

  {
    path: '/posts/:id',  // 게시글 상세
    component: PostShow,
  },
  // ---------------
  // 에러 관련
  // ---------------
  {
    path: '/errors',
    component: CustomError,
  },
];

//라우터 인스턴스 생성
const router = createRouter({
  history: createWebHistory(),
  routes,
  //routes: routes, // 우리가 만든 'const routes '를 가 routes 변수와 속성명이랑 같으면 생략이 가능함!! 자바스크립트 문법임.   
}); // 모르면 외우래 ㅠ 이거 고정임!!

export default router; // 딱1개만 내보낼께 : router를

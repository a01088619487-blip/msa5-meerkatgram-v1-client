<script setup>// serup이빠져잇으면 오류가 날수잇음
import { RouterLink, useRouter } from 'vue-router';
import { useAuthStore } from '../store/useAuthStore';
import myAxios from '../api/myAxios';

const router = useRouter();
const authStore = useAuthStore();


// 로그인 
const redirectLogin = () =>{
  // 기존 URL을 히스토리 스택에 추가하고 해당 URL로이동
  router.push('/login');
}
//회원가입
const redirectSignUp = () =>{
  router.push('/sign-up');
}

//로그아웃
const logout = async () => {
  try {
    await myAxios.post('/api/auth/logout'); 
    authStore.clearAuthStore(); 
  } catch (error) {
    console.error(error);
    alert('로그아웃 처리에 실패했습니다.');
  }

  // clearAuthStore -> useAuthStore.js에 -> 3. Actionsconst clearAuthStore = () =>{ isLoggedIn.value = false;..

}


</script>

<template>
  <header class="header">
    <RouterLink class="logo" to="/">Meerkatgram</RouterLink>
    <!-- RouterLink를 슬때 자동연결 해서 import { RouterLink,..}추가가 된것을 확인할수있다 -->
    <!-- 라우터링크를 만들어서 이건 지움. <a class="logo" href="/">Meerkatgram</a> -->
    <div class="header-actions">
      <button 
        v-if="!authStore.isLoggedIn"
        class="btn btn-outline"
        @click="redirectLogin()">로그인</button> 
        <!-- 유지 보수 관리 할때는 자바스크립트 용어로 쓰면  함수로 위로  먼저 정해주고 함수를 호출하는 방식으로 하는게 좋음  -->
      
      <button 
        v-if="!authStore.isLoggedIn"
        class="btn btn-small"
        @click="redirectSignUp()">회원가입</button>

        <button  
        v-if="authStore.isLoggedIn"
        class="btn btn-small"
        @click="logout()">로그아웃</button>


    </div>
  </header>
</template>

<style scoped>
.header{
  display :flex;
  align-items : center;
  justify-content : space-between;
  max-width : var(--width-wide);
  margin : 0 auto;
  padding: var(--space-3) var(--space-4); 
  border-bottom : 1px solid var(--color-border);
    }
.logo{
  font-size: 22px;
  font-weight : 800;
  text-decoration: none;
  letter-spacing: -0.02em;
}
.header-actions{
  display: flex;
  gap : var(--space-2);
}
</style>

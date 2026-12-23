<script setup>
import { ref } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import loginValidator from '../../utils/validator/domain/auth/loginValidator';
import myAxios from '../../api/myAxios';
import { useAuthStore } from '../../store/useAuthStore';

// import { email, password } from '../../utils/validator/rule/userRule'; 이거 자동완성 시키면안도 ㅐㅠ

const authStore =useAuthStore(); // ahthStore 가져오기(useAuthStore.ja에 export const useAuthStore = defineStore('authStore' 이거?)
const router = useRouter();// 사진 1번과의 차이 설명원함

const loginForm =ref({
  email: '',
  password:'',
});

const valiedErros = ref({
  email: '',
  password: '',
});

const handleSubmit = async() =>{
  //유효성 검사
  valiedErros.value.email = loginValidator.email(loginForm.value.email);

  valiedErros.value.password = loginValidator.password(loginForm.value.password);

  if (valiedErros.value.email || valiedErros.value.password) {
    //유효성 검사 실패시, `handleSubmit()`처라 종료
    return;
  }
  // 로그인 API호출 
  // const response = await myAxios.post('/api/auth/login',loginForm.value); 를 try-catch문으로 바꿀꺼임
  // loginForm으로 전달해주면된다.
  // console.log(response);
  try {
     const response = await myAxios.post('/api/auth/login',loginForm.value);
    authStore.setAuthState(response.data.payload.user,response.data.payload.accessToken);
      // ▶ 먼저 저장하고
    
    router.replace('/posts'); // replace() : Web History를 남기지 않고 설정한 페이지로 이동 
    // ▶ 그다음 이동. 로그인에 실패하면 catch로 가서 이 줄은 실행 안 됨
  } catch (error) {
    console.error(error);
    
  }


}
</script>

<template>
  <main class="page page-narrow stack">
    <h2 class="hero-logo">Meerkatgram</h2>
    <form class="form" novalidate @submit.prevent="handleSubmit">
      <!-- novalidate 넣으면 경고 창이 안뜨는걸 확인 가능함 사진1  그래서 이제 실패햇을때 나오는 방법도 해야함-->
      
      <div class="field">
        <label for="email" class="field-label">이메일</label>
        <input type="email" class="input" id="email" placeholder="user@example.com" v-model="loginForm.email">
        <p class="msg-error" v-if="valiedErros.email">{{valiedErros.email}}</p>
      </div>
      
      <div class="field">
        <label for="password" class="field-label">비밀번호</label>
        <input type="password" class="input" id="password" placeholder="비밀번호" v-model="loginForm.password">
        <p class="msg-error" v-if="valiedErros.password">{{valiedErros.password}}</p>
        
      </div>

      <button type="submit" class="btn btn-block">로그인</button>
    </form>
    <p class="link-row">아직 계정이 없으신가요? <router-link to="/sign-up">회원가입</router-link></p>

  </main>
</template>

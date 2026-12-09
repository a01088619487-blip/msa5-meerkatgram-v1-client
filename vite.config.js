import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173, // 개발용 내장서버 포트 고정 
    strictPort: true, // 포트가 이미 사용중이면 다른 포트로 실행하지 않고 , 오류를 발생시키는 옵션 
    proxy:{//객체값으로 설정 
      // **Proxy를 설정할 경우, axios 처리에서 Backend의 Origin을 명확하게 설정하면 안된다.**
      // **(Proxy가 동작하려면 브라우저가 현재 열린 프론트엔드 개발 서버로 요청을 보내야 해당 요청을 가로채서 동작)**
      // URL의 Path 부분이 '/api'로 시작하는 요청에 대해서 프록시 서버를 거쳐서 요청을 보내겟다.
      '/api' : {// 키설정: '/api' 할때  '' 필수 
        target:'http://localhost:8080', // Request를 보낼 대상 서버 Origin
        changeOrigin: true, //Request Header Host 속성의 값을 'target'으로 변경 
        // 우리가 지금 리퀘스트에 헤더부분에 호스트라는 필드가 (속성)있음  타겟값' target:'http://localhost:8080' 으로 변경
         secure: false, // SSL 인증서 검증 무시 
         //안전한 사이트라고  알려주는거임.. 
         // 현재는  개발할때 발급 불가이므로 (로컬호스트라) 그래서 현재는 꺼둠. 
         // 그럼 HTTP랑 상관이 없는가? http랑은 상관없다 'https://...' 를 쓸때 안전한 도메인이라고하는거라  지금은 딱히? 상관은없는거다  결론은 우회하는 방법 
         // 이거에 대해 좀 그림으로 설명좀 해주셈

        }
    }
  }
})

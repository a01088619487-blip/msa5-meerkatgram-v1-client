// import dayjs = require("dayjs"); 현재 안쓰는 방식임 그래서 바꿀꺼임
import dayjs from "dayjs";

export const dateFormatToYYYYMMDDHHmm = (val) => dayjs(val).format('YYYY-MM-DD HH:mm');
// export const test = () => {}; 예시인데 이건 잘 모르겟네 mainjs 보여주면서 설명해주는건데둥 

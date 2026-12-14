// 값 출처: 10번 논문 results/table_band_depth_summary.csv, table_spread_by_depth.csv (Argo, 2023년 1·7월 첫 주)
const DATA={"polar": {"10": [2.29, 3.94, 504], "100": [1.04, 3.02, 525], "200": [1.74, 2.5, 462], "500": [1.45, 1.81, 386], "1000": [1.04, 1.16, 287], "1500": [0.83, 1.01, 237], "2000": [0.47, 0.93, 126]}, "temperate": {"10": [16.36, 5.17, 2112], "100": [13.45, 4.33, 1978], "200": [11.76, 4.03, 1861], "500": [8.43, 3.3, 1732], "1000": [4.95, 2.19, 1520], "1500": [3.18, 1.35, 1331], "2000": [2.69, 1.5, 786]}, "tropical": {"10": [27.15, 2.13, 1893], "100": [22.02, 4.75, 1778], "200": [15.92, 3.82, 1763], "500": [8.47, 1.39, 1649], "1000": [4.84, 0.94, 1487], "1500": [3.43, 0.61, 1330], "2000": [2.66, 0.58, 870]}};
const SPREAD={"10": [24.86, 1.0], "100": [20.98, 0.844], "200": [14.19, 0.571], "500": [7.02, 0.282], "1000": [3.91, 0.157], "1500": [2.59, 0.104], "2000": [2.22, 0.089]}; // 수심: [위도대 간 평균 수온 차이(°C), 표층 대비 비율]
const NAME={tropical:'열대',temperate:'온대',polar:'극지'};
function band(text){
  const lat=Number(text);
  if(String(text).trim()===''||!Number.isFinite(lat)||Math.abs(lat)>90) return {error:'위도는 -90에서 90 사이의 숫자로 입력해 주세요.'};
  const a=Math.abs(lat);
  if(a<=20) return {band:'tropical'};
  if(a>=30&&a<=50) return {band:'temperate'};
  if(a>=60&&a<=80) return {band:'polar'};
  return {error:'이 위도는 연구 범위 밖입니다. 열대 0~20°, 온대 30~50°, 극지 60~80°만 분석했습니다.'};
}
function estimate(text,depth){
  const b=band(text); if(b.error) return b;
  const [mean,sd,n]=DATA[b.band][depth];
  return {band:b.band,mean,sd,n};
}
function compare(a,b,depth){
  const x=estimate(a,depth),y=estimate(b,depth);
  if(x.error||y.error) return {error:x.error||y.error};
  return {x,y,diff:Math.round(Math.abs(x.mean-y.mean)*100)/100};
}
// 논문의 사전 판정 기준: 차이 3.0 °C 이하 그리고 표층의 20% 이하
function similar(depth){
  const [spread,ratio]=SPREAD[depth];
  return {spread,ratio,pass:spread<=3&&ratio<=0.2};
}
if(typeof module!=='undefined') module.exports={DATA,SPREAD,band,estimate,compare,similar};

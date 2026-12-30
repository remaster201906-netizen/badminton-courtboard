/* ============================================================
   코트보드 Pro — 광고 슬롯 모듈 (유일한 수익화 지점)
   ------------------------------------------------------------
   사용법: 아래 CBAdsConfig에 광고 코드만 넣으면 바로 수익이 붙습니다.
   - 카카오 애드핏(AdFit): 광고 단위 ID만 넣으면 됩니다.
     예) adfitUnitLanding: 'DAN-xxxxxxxx'
   - Google AdSense: data-ad-client / data-ad-slot 값을 넣습니다.
     예) adsenseClient: 'ca-pub-1234567890123456',
         adsenseSlotLanding: '1234567890'
   - 직접 스폰서 배너: sponsorBanner에 HTML 문자열을 넣으면
     전광판 하단 스폰서 슬롯 등에 표시됩니다.
     예) sponsorBanner: '<a href="https://..." target="_blank">XX 셔틀콕 최저가</a>'
   - 문의 연락처: contact에 카톡 채널/이메일을 넣으면
     "광고·제휴 문의" 모달에 표시됩니다.
   광고 코드가 없으면 레이아웃이 깨지지 않는 절제된 자리표시
   ('광고 영역 · AD')만 보여 줍니다. enabled:false로 모두 숨길 수 있어요.
   ============================================================ */
window.CBAdsConfig={
  enabled:true,
  adsenseClient:'',          // 예: 'ca-pub-XXXXXXXXXXXXXXXX'
  adsenseSlotLanding:'',     // 랜딩·투표·게이트 하단 반응형 배너
  adsenseSlotSub:'',         // 기록 / 모임·설정 하단 배너
  adsenseSlotOps:'',         // 운영(코트) 탭 맨 하단 얇은 배너
  adfitUnitLanding:'',       // 예: 'DAN-xxxxxxxx' (카카오 애드핏)
  adfitUnitSub:'',
  adfitUnitOps:'',
  adfitUnitScoreboard:'',    // 전광판 하단 스폰서 슬롯 (체육관 거치 화면)
  sponsorBanner:'',          // 직접 스폰서 HTML (전광판 스폰서 슬롯 우선 표시)
  contact:''                 // 예: '카톡 채널 다지AI컴퍼니 · courtboard@example.com'
};
window.CBAds=(function(){
  'use strict';
  var C=window.CBAdsConfig;
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function tag(){
    return '<span class="ad-tag">AD</span>';
  }
  function adfit(unit,label){
    return '<ins class="kakao_adfit" style="display:block;width:100%" data-ad-unit="'+esc(unit)+'"'+
      ' data-ad-width="320" data-ad-height="100" data-ad-onfail="hide"></ins>'+
      '<script>window.adfitSlots=window.adfitSlots||[];window.adfitSlots.push("'+esc(unit)+'");<\/script>'+tag()+
      '<span>'+esc(label||'')+'</span>';
  }
  function adsense(slot,label){
    return '<ins class="adsbygoogle" style="display:block;width:100%" data-ad-client="'+esc(C.adsenseClient)+'" data-ad-slot="'+esc(slot)+'" data-ad-format="auto" data-full-width-responsive="true"></ins>'+
      '<script>(window.adsbygoogle=window.adsbygoogle||[]).push({});<\/script>'+tag()+'<span>'+esc(label||'')+'</span>';
  }
  function placeholder(label){
    return tag()+'<span>광고 영역 · AdFit / AdSense 연동 준비'+(label?' · '+esc(label):'')+'</span>';
  }
  function html(kind){
    if(!C.enabled)return '';
    // 전광판 스폰서 슬롯: 직접 스폰서 배너 우선
    if(kind==='scoreboard'){
      if(C.sponsorBanner)return '<div class="ad-inner" style="border-style:solid">'+C.sponsorBanner+tag()+'</div>';
      if(C.adfitUnitScoreboard)return '<div class="ad-inner">'+adfit(C.adfitUnitScoreboard,'스폰서')+'</div>';
      if(C.adsenseClient&&C.adsenseSlotScoreboard)return '<div class="ad-inner">'+adsense(C.adsenseSlotScoreboard,'스폰서')+'</div>';
      return '<div class="ad-inner">'+placeholder('이 화면 하단에 배드민턴 용품점·셔틀콕·지역 체육관 스폰서 배너가 들어갈 자리')+'</div>';
    }
    var unit=kind==='landing'?C.adfitUnitLanding:kind==='ops'?C.adfitUnitOps:C.adfitUnitSub;
    var slot=kind==='landing'?C.adsenseSlotLanding:kind==='ops'?C.adsenseSlotOps:C.adsenseSlotSub;
    var label=kind==='landing'?'':kind==='ops'?'':'';
    if(unit)return '<div class="ad-inner">'+adfit(unit,label)+'</div>';
    if(C.adsenseClient&&slot)return '<div class="ad-inner">'+adsense(slot,label)+'</div>';
    return '<div class="ad-inner">'+placeholder('')+'</div>';
  }
  function fill(){
    var nodes=document.querySelectorAll('[data-ad]');
    for(var i=0;i<nodes.length;i++){
      var el=nodes[i];
      if(el.dataset.done)continue;
      el.dataset.done='1';
      var h=html(el.dataset.ad);
      if(!h){el.hidden=true;continue}
      el.innerHTML=h;
      // 애드핏 스크립트 로드 (실제 단위 ID가 있을 때만)
      try{
        var units=el.querySelectorAll('ins.kakao_adfit');
        if(units.length&&!document.getElementById('adfit-sdk')){
          var s=document.createElement('script');s.id='adfit-sdk';s.src='//t1.daumcdn.net/adfit/static/ad.min.js';document.head.appendChild(s);
        }
      }catch(e){}
    }
  }
  return {fill:fill,html:html};
})();

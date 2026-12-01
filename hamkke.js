(function(){
  var D = window.DEMO_DATA;
  function $(s,r){return (r||document).querySelector(s);}
  function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}

  /* 탭 */
  var tabs = $$('.hk-tabs [role=tab]');
  function openTab(id){
    tabs.forEach(function(t){
      var on = t.id === 't-'+id;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      $('#'+t.getAttribute('aria-controls')).classList.toggle('on', on);
    });
    if (history.replaceState) history.replaceState(null,'','#'+id);
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){openTab(t.id.slice(2));});
    t.addEventListener('keydown',function(e){
      var n = e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
      if(!n) return;
      var nx = tabs[(i+n+tabs.length)%tabs.length]; nx.focus(); nx.click();
    });
  });
  $$('[data-go]').forEach(function(b){b.addEventListener('click',function(){openTab(b.dataset.go); window.scrollTo(0,0);});});
  if (location.hash && $('#t-'+location.hash.slice(1))) openTab(location.hash.slice(1));

  /* 1. 나의 전형 안내 */
  $('#guideBtn').addEventListener('click',function(){
    var g=($('input[name=g]:checked')||{}).value, h=($('input[name=h]:checked')||{}).value, e=($('input[name=e]:checked')||{}).value;
    if(!g||!h||e===undefined){ $('#guideEmpty').textContent='세 가지 질문에 모두 답해 주세요.'; return; }
    var lvl = ['처음 물적응','기초','기초 이후'][+e];
    var rows = [
      ['추천 반','<span class="tag new">제안</span>성인 장애인 수영 입문반 ('+lvl+' 단계부터, 강사 1명당 적은 인원). 물 적응·호흡·균형부터 시작'],
      ['등록 방법','<span class="tag new">제안</span>자정 선착순 대신 상담 신청 → 상담 → 반 배정. 자리가 없으면 대기 순번 안내'],
      ['요금 할인', g==='severe'
        ? '<span class="tag now">현재</span>본인 + 보호자 1인 50% 할인 (보호자도 같은 프로그램·시간 등록 시)'
        : '<span class="tag chk">확인 필요</span>심하지 않은 장애의 할인 기준은 수영장에 확인해 주세요 (02-2180-3732)'],
      ['동행자', h==='yes'
        ? '<span class="tag chk">상담 때 확인</span>입수·탈의 보조 가능 범위는 상담에서 안내 (동행자 무료 입장은 후속 협의 과제)'
        : '혼자 이용 가능'],
      ['필요 서류','<span class="tag chk">확인 필요</span>장애 확인 서류 (복지카드 등). 정확한 종류는 상담 때 안내'],
      ['다음 할 일','<button class="hk-btn sm" type="button" data-go2="apply">상담 신청하러 가기</button>']
    ];
    $('#guideEmpty').style.display='none';
    var dl=$('#guideResult');
    dl.innerHTML = rows.map(function(r){return '<div class="hk-row"><dt>'+r[0]+'</dt><dd>'+r[1]+'</dd></div>';}).join('');
    dl.classList.add('on');
    $('[data-go2]',dl).addEventListener('click',function(){openTab('apply');});
  });

  /* 2. 상담 신청 (localStorage, 시연용) */
  var KEY='hamkke_demo_apps';
  function load(){try{return JSON.parse(localStorage.getItem(KEY))||[];}catch(e){return [];}}
  function save(a){localStorage.setItem(KEY,JSON.stringify(a));}
  $('#applyForm').addEventListener('submit',function(ev){
    ev.preventDefault();
    var need=$$('input[name=need]:checked').map(function(i){return i.value;});
    var day=$$('input[name=day]:checked').map(function(i){return i.value;});
    if(!$('#fName').value.trim()||!$('#fTel').value.trim()){ $('#formErr').textContent='이름과 연락처를 적어 주세요.'; return; }
    if(!day.length){ $('#formErr').textContent='가능한 요일을 하나 이상 골라 주세요.'; return; }
    $('#formErr').textContent='';
    var apps=load(); var no='HK-2612-'+String(101+apps.length).padStart(4,'0');
    apps.push({no:no,date:new Date().toISOString().slice(0,10),type:$('#fType').value,need:need,day:day,status:0});
    save(apps);
    $('#okNo').textContent=no; $('#applyOk').classList.add('on'); $('#qNo').value=no;
    $('#applyOk').scrollIntoView({behavior:'smooth',block:'center'});
  });

  /* 3. 진행 상태 */
  var SAMPLE={'HK-2612-0007':{date:'2026-12-02',status:3,reason:'시간 불일치 (희망: 토요일 오전)',wait:'대기 2번째'}};
  var ST=['상담 신청','상담 완료','반 배정','대기'];
  $('#qSample').addEventListener('click',function(){$('#qNo').value='HK-2612-0007';});
  $('#qBtn').addEventListener('click',function(){
    var no=$('#qNo').value.trim().toUpperCase();
    var a=load().filter(function(x){return x.no===no;})[0] || SAMPLE[no];
    var out=$('#qOut');
    if(!a){out.innerHTML='<p>해당 접수번호를 찾지 못했어요. 번호를 다시 확인해 주세요.</p>'; return;}
    var s=a.status, steps=['상담 신청','상담','반 배정','수강 시작'];
    var li=steps.map(function(t,i){
      var c = (s===3 && i===2)?'wait':(i<= (s===3?1:s) ? 'done':'');
      return '<li data-n="'+(i+1)+'" class="'+c+'">'+(s===3&&i===2?'대기 중':t)+'</li>';
    }).join('');
    out.innerHTML='<ol class="steps">'+li+'</ol>'+
      '<div class="hk-row"><dt>접수번호</dt><dd>'+esc(no)+'</dd></div>'+
      '<div class="hk-row"><dt>신청일</dt><dd>'+esc(a.date)+'</dd></div>'+
      '<div class="hk-row"><dt>현재 상태</dt><dd><span class="pill s'+s+'">'+ST[s]+'</span>'+(a.wait?' '+esc(a.wait):'')+'</dd></div>'+
      (a.reason?'<div class="hk-row"><dt>대기 사유</dt><dd>'+esc(a.reason)+'</dd></div>':'')+
      (s===0?'<p class="hk-note" style="margin-top:12px">담당자가 3일 안에 상담 전화를 드려요 (제안 기준).</p>':'');
  });

  /* 4. 공지 분류 (실제 API 수집본) */
  var cats=Object.keys(D.notices), cur=cats[0];
  $('#ntcLead').innerHTML='올림픽수영장 공지 <b>'+D.noticeTotal.pool.toLocaleString()+'건</b>과 올림픽공원 스포츠센터 공지 <b>'+D.noticeTotal.sc.toLocaleString()+'건</b>을 제목으로 분류했어요. 분류별 최근 공지를 보여 줍니다.';
  function drawNtc(){
    $('#ntcCats').innerHTML=cats.map(function(c){return '<button type="button" aria-pressed="'+(c===cur)+'" data-c="'+c+'">'+c+' <small>'+D.noticeCount[c]+'</small></button>';}).join('');
    $$('#ntcCats button').forEach(function(b){b.addEventListener('click',function(){cur=b.dataset.c;drawNtc();});});
    $('#ntcList').innerHTML=D.notices[cur].map(function(n){return '<li><span>'+esc(n.t)+'</span><span class="src">'+esc(n.s)+'</span></li>';}).join('');
  }
  drawNtc();

  /* 6. 운영자 화면 */
  var smax=Math.max.apply(null,D.slots.map(function(x){return x[1];}));
  $('#slotBars').innerHTML=D.slots.map(function(x){return '<li'+(x[1]<=6?' style="color:#5E35C2;font-weight:700"':'')+'><span>'+x[0]+'시대'+(x[1]<=6?' (후보)':'')+'</span><span class="b" style="width:'+(x[1]/smax*100)+'%'+(x[1]<=6?';background:#7B4FE0':'')+'"></span><span>'+x[1]+'</span></li>';}).join('');
  var tot=D.lessonDecTotal, max=D.lessonDec[0][1];
  $('#whyLead').innerHTML='2026년 12월 올림픽수영장 수영 강좌 <b>'+tot+'개</b>의 대상별 구성. 개방된 강좌 <b>'+D.lessonAll.toLocaleString()+'건</b> 전체에서도 장애인 대상 강좌는 0건입니다.';
  $('#bars').innerHTML=D.lessonDec.map(function(r){return '<li><span>'+esc(r[0])+'</span><span class="b" style="width:'+(r[1]/max*100)+'%"></span><span>'+r[1]+'</span></li>';}).join('')+
    '<li class="zero"><span>장애인</span><span class="b"></span><span>0</span></li>';
  var demo=[
    ['HK-2612-0001','2026-12-01','웹','입수 보조, 동행자 입장',2,''],
    ['HK-2612-0002','2026-12-01','전화','탈의 보조',1,''],
    ['HK-2612-0003','2026-12-01','복지관 대리','휠체어 이동, 입수 보조',3,'시설 부족'],
    ['HK-2612-0004','2026-12-02','웹','동행자 입장',2,''],
    ['HK-2612-0005','2026-12-02','웹','입수 보조',0,''],
    ['HK-2612-0006','2026-12-02','전화','탈의 보조, 동행자 입장',3,'자리 없음'],
    ['HK-2612-0007','2026-12-02','웹','입수 보조',3,'시간 불일치']
  ];
  load().forEach(function(a){demo.push([a.no,a.date,'웹',a.need.join(', ')||'-',a.status,'']);});
  function drawAdmin(){
    var c=[0,0,0,0]; demo.forEach(function(r){c[r[4]]++;});
    $('#kpi').innerHTML='<div><b>'+demo.length+'</b><span>상담 신청</span></div><div><b>'+c[1]+'</b><span>상담 완료</span></div><div><b>'+c[2]+'</b><span>반 배정</span></div><div><b>'+c[3]+'</b><span>대기</span></div>';
    $('#adminT tbody').innerHTML=demo.map(function(r,i){
      return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td><td>'+esc(r[3])+'</td><td><span class="pill s'+r[4]+'">'+ST[r[4]]+'</span></td><td>'+(r[5]||'-')+'</td><td>'+
        (r[4]<2?'<button class="hk-btn line sm" type="button" data-i="'+i+'">'+(r[4]===0?'상담 완료로':'배정')+'</button>':'-')+'</td></tr>';
    }).join('');
    $$('#adminT button').forEach(function(b){b.addEventListener('click',function(){
      var r=demo[+b.dataset.i]; r[4]++;
      var apps=load(); apps.forEach(function(a){if(a.no===r[0])a.status=r[4];}); save(apps);
      drawAdmin();
    });});
  }
  drawAdmin();
  $('#csvBtn').addEventListener('click',function(){
    var lines=['월,신청경로,필요한도움,배정결과,대기사유'].concat(demo.map(function(r){return '2026-12,'+r[2]+',"'+r[3]+'",'+ST[r[4]]+','+(r[5]||'');}));
    var blob=new Blob(['\ufeff'+lines.join('\n')],{type:'text/csv'});
    var a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='함께수영_상담통계_2026-12_예시.csv'; a.click();
  });
})();

const nationalAddressExamples=[
  ['04524','서울특별시 중구 세종대로 110'],
  ['34125','대전광역시 유성구 대학로 99'],
  ['32552','충청남도 공주시 웅진로 203'],
  ['48058','부산광역시 해운대구 센텀중앙로 79'],
  ['30128','세종특별자치시 나성로 96']
];
state.contact=Object.assign({name:'시연 시민',phone:'010-0000-0000',email:'citizen@example.com',postcode:'32552',address:'충청남도 공주시 웅진로 203',addressDetail:'시연용 주소 · 실제 주소 입력 금지'},state.contact||{});
const basePersonalPage=personal;
personal=function(){
  basePersonalPage();
  const hero=app.querySelector('.profile-hero');
  if(!hero||app.querySelector('#contact-profile'))return;
  hero.insertAdjacentHTML('afterend',`<section class="section section-band contact-profile" id="contact-profile"><div class="section-head"><div><h2>내 기본정보</h2><p>연락·주소 정보와 정책 추천에 필요한 생활조건을 직접 관리합니다.</p></div><span class="contact-private">시연 정보 · 이 브라우저에만 저장</span></div><form id="contact-profile-form"><div class="contact-grid"><label>이름<input name="name" autocomplete="name" maxlength="40" value="${esc(state.contact.name)}" placeholder="이름"></label><label>연락처<input name="phone" type="tel" autocomplete="tel" inputmode="tel" maxlength="20" value="${esc(state.contact.phone)}" placeholder="010-0000-0000"></label><label>이메일<input name="email" type="email" autocomplete="email" maxlength="100" value="${esc(state.contact.email)}" placeholder="name@example.com"></label><label>우편번호<div class="contact-address-row"><input name="postcode" id="contact-postcode" inputmode="numeric" maxlength="5" value="${esc(state.contact.postcode)}" placeholder="우편번호"><button type="button" id="contact-address-search">주소 찾기</button></div></label><label class="contact-wide">기본 주소<input name="address" id="contact-address" autocomplete="street-address" maxlength="160" value="${esc(state.contact.address)}" placeholder="주소 검색 후 선택"></label><label class="contact-wide">상세 주소<input name="addressDetail" autocomplete="address-line2" maxlength="100" value="${esc(state.contact.addressDetail)}" placeholder="동·호수 등 상세 주소"></label></div><div class="contact-form-foot"><p>이름·연락처·이메일은 시연 화면의 프로필 정보입니다. 실제 서비스에서는 항목별 동의와 수정·삭제가 제공되어야 합니다.</p><button class="primary" type="submit">기본정보 저장</button></div></form><div class="contact-helper-row"><button type="button" data-condition>생활조건·관심정보 수정</button><span>혼인·자녀·주거·차량·일자리·관심분야를 추천에 반영합니다.</span></div></section>`);
  const form=app.querySelector('#contact-profile-form');
  form.querySelector('[name="phone"]').addEventListener('input',e=>{const digits=e.target.value.replace(/\\D/g,'').slice(0,11);e.target.value=digits.length>7?digits.replace(/(\\d{3})(\\d{4})(\\d+)/,'$1-$2-$3'):digits.length>3?digits.replace(/(\\d{3})(\\d+)/,'$1-$2'):digits});
  form.onsubmit=e=>{e.preventDefault();const f=new FormData(form);state.contact=Object.fromEntries(['name','phone','email','postcode','address','addressDetail'].map(k=>[k,String(f.get(k)||'').trim()]));save();toast('내 기본정보를 저장했습니다')};
  app.querySelector('#contact-address-search').onclick=()=>{showModal('주소 찾기','주소와 우편번호를 편하게 입력하도록 돕는 시연용 주소검색입니다.',`<label for="contact-address-query">도로명·지역 검색</label><input id="contact-address-query" autocomplete="off" placeholder="예: 공주시, 대학로, 세종"><div class="contact-address-results">${nationalAddressExamples.map(([zip,address])=>`<button type="button" class="contact-address-option" data-zip="${zip}" data-address="${address}"><b>${address}</b><small>우편번호 ${zip}</small></button>`).join('')}</div><p class="contact-disclaimer">이 목록은 예시이며 실제 주소 API와 연결되지 않습니다. 상세 주소는 선택 후 직접 입력하세요.</p>` ,`<button class="outline-btn" data-contact-cancel>닫기</button>`);modal.querySelector('[data-contact-cancel]').onclick=()=>modal.close();const q=modal.querySelector('#contact-address-query');q.oninput=()=>modal.querySelectorAll('.contact-address-option').forEach(b=>b.hidden=!(b.dataset.address+b.dataset.zip).toLowerCase().includes(q.value.trim().toLowerCase()));modal.querySelectorAll('.contact-address-option').forEach(b=>b.onclick=()=>{form.querySelector('[name="postcode"]').value=b.dataset.zip;form.querySelector('[name="address"]').value=b.dataset.address;modal.close();form.querySelector('[name="addressDetail"]').focus()})};
};
if((location.hash.slice(1)||'home').split('/')[0]==='profile')render();


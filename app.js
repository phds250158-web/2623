const questionSelect=document.getElementById('question');
for(let i=1;i<=45;i++){const option=document.createElement('option');option.value=i;option.textContent=`${i}번`;questionSelect.appendChild(option)}
const show=(id)=>{document.querySelectorAll('.form-step').forEach(el=>el.classList.add('hidden'));document.getElementById(id).classList.remove('hidden');};
document.getElementById('next1').addEventListener('click',()=>show('step2'));
document.getElementById('back2').addEventListener('click',()=>show('step1'));
document.getElementById('back3').addEventListener('click',()=>show('step2'));
document.getElementById('reset').addEventListener('click',()=>{['choice','evidence','reason','solution'].forEach(id=>document.getElementById(id).value='');show('step1');});
document.getElementById('diagnose').addEventListener('click',()=>{
 const choice=document.getElementById('choice').value.trim(), evidence=document.getElementById('evidence').value.trim(), reason=document.getElementById('reason').value.trim(), solution=document.getElementById('solution').value.trim();
 if(!choice||!evidence||!reason){alert('헷갈린 선지, 근거, 생각한 이유를 모두 적어주세요.');return;}
 const area=document.getElementById('area').value, year=document.getElementById('year').value, exam=document.getElementById('exam').value, num=questionSelect.value;
 const result=document.getElementById('result');
 result.innerHTML=`<p><strong>${year} ${exam} · ${area} ${num}번</strong></p>
 <span class="tag">체험용 진단</span>
 <h4>🔎 사고 과정 돌아보기</h4>
 <p>네가 헷갈린 선지는 <strong>${escapeHtml(choice)}</strong>라고 적어 줬어. 우선 그 선지를 판단할 때 사용한 근거와 생각을 나눠서 살펴보자.</p>
 <h4>🧠 내가 사용한 근거</h4><p>${escapeHtml(evidence)}</p>
 <h4>💭 판단 과정</h4><p>${escapeHtml(reason)}</p>
 <h4>🌱 다음에 확인할 점</h4><p>선지의 표현과 지문 근거가 정확히 대응하는지, 내가 근거에 없는 내용을 덧붙이거나 표현의 범위를 바꾸지는 않았는지 다시 확인해 봐. ${solution?'입력한 해설도 함께 비교해 보면서 판단 과정을 점검해 봐.':'정답과 해설을 확인한 뒤, 처음 생각과 어떤 부분이 달랐는지 한 문장으로 정리해 봐.'}</p>
 <p class="notice">이 화면은 입력 내용 표시와 기본 점검을 위한 예시입니다. 실제 AI가 사고 오류를 판별하는 분석은 연결되지 않았어요.</p>`;
 show('step3');
});
function escapeHtml(str){return str.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}

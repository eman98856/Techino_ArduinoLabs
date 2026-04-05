// scripts.js — Techino platform behavior (Arabic RTL)
// Lessons data
const LESSONS = [
  { id: 'intro', title: 'مقدمة عن الأردوينو', desc: 'ما هو الأردوينو ولماذا نستخدمه؟', img: 'لوحة الاردوينو.jpg', content: 'الأردوينو هو منصة إلكترونية مفتوحة المصدر تعتمد على متحكم دقيق (Microcontroller) لتصميم مشاريع تفاعلية. نستخدمه في التعليم، البروتوتايب، والمشاريع الذكية.'},
  { id: 'led', title: 'تشغيل LED', desc: 'وميض LED على البن 13', img: 'لد.jpeg', content: 'وصل LED بالمقاوم إلى البن 13 والأرضي، ثم ارفع الكود التالي: void setup() { pinMode(13, OUTPUT); } void loop() { digitalWrite(13,HIGH); delay(500); digitalWrite(13,LOW); delay(500); }' },
  { id: 'ultrasonic', title: 'حساس المسافة HC-SR04', desc: 'قياس المسافة بالموجات فوق الصوتية', img: 'حساس مسافه.jpeg', content: 'الحساس يحتوي على TRIG وECHO وVCC وGND. أرسل نبضة وقياس طول النبضة المرتدة لحساب المسافة.'},
  { id: 'servo', title: 'تحريك سيرفو', desc: 'التحكم بمحركات السيرفو', img: 'سيرفو.jpeg', content: 'استخدم مكتبة Servo.h، اربط الإشارة على بن 9، ثم استخدم s.write(angle) لتغيير الزاوية.'},
  { id: 'ldr', title: 'حساس الضوء LDR', desc: 'قراءة مستوى الإضاءة', img: 'حساس الضوء.png', content: 'وصل LDR إلى مدخل تناظري A0 وقم بقراءة القيمة بواسطة analogRead ومن ثم اتخذ إجراءً بناءً على العتبة.'},
  { id: 'temperature', title: 'حساس الحرارة (DHT/LM35)', desc: 'قراءة درجة الحرارة والرطوبة', img: 'حساس الحرارة .png', content: 'يمكنك استخدام DHT11 لقراءة درجة الحرارة والرطوبة أو LM35 لدرجة الحرارة فقط.'},
  { id: 'potentiometer', title: 'مقاوم متغير Potentiometer', desc: 'قراءة المقاومة المتغيرة', img: 'المقاومة المتغيره .png', content: 'وصل طرفي المقاومة 5V وGND، الوسط إلى A0، واقرأ القيمة بواسطة analogRead.'},
  { id: 'push_button', title: 'زر الضغط Push Button', desc: 'استخدام الأزرار في المشاريع', img: 'زر  الضغط.png', content: 'استخدم INPUT_PULLUP لقراءة الحالة وتعرف ضغط الزر بواسطة digitalRead.'}
];

// render lesson list
function renderLessonList(containerId){
  const container = document.getElementById(containerId);
  if(!container) return;
  container.innerHTML = '';
  LESSONS.forEach(ls => {
    const div = document.createElement('div');
    div.className = 'lesson-card';
    div.innerHTML = `
      <img src="${ls.img}" alt="${ls.title}" />
      <div style="flex:1">
        <div style="font-weight:700;color:var(--accent)">${ls.title}</div>
        <div style="font-size:13px;color:var(--muted);margin-top:6px">${ls.desc}</div>
      </div>
    `;
    div.onclick = () => {
      if(window.location.pathname.endsWith('lessons.html')) {
        showLessonDetail(ls.id);
        document.querySelectorAll('.lesson-card').forEach(c=>c.classList.remove('active'));
        div.classList.add('active');
      } else {
        window.location.href = `lessons.html?lesson=${ls.id}`;
      }
    };
    container.appendChild(div);
  });
}

// show detail
function showLessonDetail(lessonId){
  const lesson = LESSONS.find(l => l.id === lessonId);
  const container = document.getElementById('lessonDetail');
  if(!lesson || !container) return;
  container.innerHTML = `
    <div class="lesson-title">${lesson.title}</div>
    <div style="display:flex;gap:16px;align-items:flex-start;margin-top:8px">
      <img src="${lesson.img}" alt="${lesson.title}" style="width:300px;border-radius:12px;object-fit:cover"/>
      <div style="flex:1">
        <div class="lesson-desc">${lesson.content}</div>
        <div style="margin-top:12px">
          <a href="editor.html?lesson=${lesson.id}" class="btn primary">جرب الكود الآن</a>
        </div>
      </div>
    </div>

    <div style="margin-top:18px">
      <h4 style="color:var(--accent);margin-bottom:8px">مثال كود</h4>
      <pre class="lesson-pre">// مثال (جزء من كود)
void setup() {
  pinMode(13, OUTPUT);
}
void loop() {
  digitalWrite(13, HIGH);
  delay(500);
  digitalWrite(13, LOW);
  delay(500);
}</pre>
    </div>
  `;
}

function scrollExamples(){ window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }); }

function initEditor(){
  const params = new URLSearchParams(window.location.search);
  const lessonId = params.get('lesson') || 'led';
  const lesson = LESSONS.find(l=>l.id===lessonId) || LESSONS[0];

  const titleDom = document.getElementById('codeTitle');
  const infoDom = document.getElementById('codeInfo');
  const editor = document.getElementById('codeEditor');

  if(titleDom) titleDom.textContent = lesson.title + ' — كود تجريبي';
  if(infoDom) infoDom.textContent = lesson.desc;

  const EXAMPLES = {
    led: `// تشغيل LED على البن 13
void setup() {
  pinMode(13, OUTPUT);
}
void loop() {
  digitalWrite(13, HIGH);
  delay(500);
  digitalWrite(13, LOW);
  delay(500);
}`,
    ultrasonic: `// مثال HC-SR04
const int trig = 9;
const int echoPin = 10;
void setup(){
  Serial.begin(9600);
  pinMode(trig, OUTPUT);
  pinMode(echoPin, INPUT);
}
void loop(){
  digitalWrite(trig, LOW); delayMicroseconds(2);
  digitalWrite(trig, HIGH); delayMicroseconds(10);
  digitalWrite(trig, LOW);
  long duration = pulseIn(echoPin, HIGH);
  float dist = duration * 0.034 / 2;
  Serial.println(dist);
  delay(500);
}`,
    servo: `#include <Servo.h>
Servo s;
void setup(){
  s.attach(9);
}
void loop(){
  s.write(0);
  delay(1000);
  s.write(90);
  delay(1000);
  s.write(180);
  delay(1000);
}`
  };

  editor.value = EXAMPLES[lessonId] || EXAMPLES['led'];

  const runBtn = document.getElementById('runBtn');
  const copyBtn = document.getElementById('copyBtn');
  const downloadBtn = document.getElementById('downloadBtn');
  const simLed = document.getElementById('simLed');
  const simTxt = document.getElementById('simTxt');

  if(copyBtn){ copyBtn.onclick = ()=>{ navigator.clipboard.writeText(editor.value).then(()=>{ simTxt.textContent='📋 تم نسخ الكود'; }); }; }
  if(downloadBtn){ downloadBtn.onclick = ()=>{ const blob = new Blob([editor.value], {type:'text/plain'}); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `${lesson.id}-sketch.ino`; a.click(); }; }
  if(runBtn){ runBtn.onclick = ()=> {
    const code = editor.value;
    const hasToggle = /digitalWrite\s*\(\s*13\s*,\s*(HIGH|LOW)\s*\)/i.test(code);
    let d = 500;
    const m = code.match(/delay\s*\(\s*(\d+)\s*\)/i);
    if(m) d = parseInt(m[1],10);
    if(hasToggle){
      simTxt.textContent = '🔄 المحاكاة تعمل — عرض بصري فقط';
      simLed.classList.add('on');
      clearInterval(window._simInterval);
      let state = true;
      window._simInterval = setInterval(()=>{ state = !state; if(state) simLed.classList.add('on'); else simLed.classList.remove('on'); }, d);
      setTimeout(()=>{ clearInterval(window._simInterval); simLed.classList.remove('on'); simTxt.textContent='✅ انتهت المحاكاة'; }, 12000);
    } else {
      simTxt.textContent = '⚠️ لا توجد أوامر تبديل LED واضحة في الكود. جرّبي digitalWrite(13, HIGH/LOW).';
      simLed.classList.remove('on');
    }
  }; }
}

document.addEventListener('DOMContentLoaded', ()=>{
  renderLessonList('lessonList');
  if(window.location.pathname.endsWith('lessons.html')){
    const q = new URLSearchParams(window.location.search);
    const id = q.get('lesson');
    if(id) showLessonDetail(id);
    else showLessonDetail(LESSONS[0].id);
  }
  if(window.location.pathname.endsWith('editor.html')){
    initEditor();
  }
});

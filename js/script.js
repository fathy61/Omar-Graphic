const hero = document.querySelector(".hero-section");
const startBtn = document.getElementById("startBtn");
  const openDiv = document.querySelector('.open');

let allAnswers = {};

const firstQuestion = {
  type: "choice",
  question: "What type of design do you need help with?",
  options: [
    { key: "A", text: "Logo Design" },
    { key: "B", text: "Social Media Design" },
    { key: "C", text: "Brand Identity" },
    { key: "D", text: "Business Card" },
    { key: "E", text: "Full Campaign" }
  ]
};

const branchQuestions = {
  A: [
    { type: "text", question: "اسم البراند أو المشروع اللي عايز تعمله لوجو إيه؟" },
    { type: "text", question: "لو فيه سلوغان أو جمله تحب نحطها تحت الاسم اكتبها." },
    { type: "text", question: "احكيلي كده باختصار المشروع بتاعك بيعمل إيه بالظبط." },
    { type: "text", question: "مين الناس اللي بتستهدفهم؟ (سن – نوع – مكان – اهتمامات...)." },
    { type: "text", question: "فيه ألوان معينة بتحبها أو مش حابب تستخدمها؟" },
    { type: "text", question: "تحب الستايل بتاع اللوجو يكون عامل إزاي؟ (مودرن – بسيط – كلاسيك – جريء...)." },
    { type: "text", question: "اللوجو هيتستخدم فين؟ (سوشيال ميديا – مطبوعات – يفطة – منتجات...)." },
    { type: "text", question: "فيه لوجوهات أو براندات عاجباك؟ ابعتهالي كمرجع." },
    { type: "text", question: "تحب اللوجو يكون كتابة بس ولا أيقونة ولا الاتنين مع بعض؟" },
    { type: "text", question: "فيه شكل أو رمز معين نفسك يكون في اللوجو؟ (زي جبل – حرف – شكل منتجك...)." }
  ],

  B: [
    { type: "text", question: "عايز أعملك تصاميم لإيه بالظبط؟ (بوستات – ستوريز – بانرات...)." },
    { type: "text", question: "عندك هوية بصرية جاهزة ولا نبدأ من الصفر؟" },
    { type: "text", question: "هدفك من السوشيال ميديا إيه؟ (تبيع أكتر – تزود متابعين – توصل لناس جديدة...)." },
    { type: "text", question: "هتنزل على أنهي بلاتفورم؟ (فيسبوك – إنستا – تيك توك – لينكدإن...)." },
    { type: "text", question: "الجمهور اللي بتكلمه شكله عامل إزاي؟" },
    { type: "text", question: "تحب التصميم يكون هادي ورايق ولا فيه حركة وطاقة أكتر؟" },
    { type: "text", question: "فيه صفحات أو براندات عاجباك طريقة شغلهم؟ ابعتهالي كمثال." },
    { type: "text", question: "تحب أضيف كابشنز على الصور ولا لأ؟" },
    { type: "text", question: "عندك صور أو عناصر لازم نستخدمها؟ (منتجات – صورك – اللوجو...)." },
    { type: "text", question: "كام تصميم محتاج؟ ونوعهم إيه (بوست – ستوري – بانر...)." }
  ],

  C: [
    { type: "text", question: "عايز أعمل هوية كاملة من الصفر ولا تكملة لحاجة موجودة؟" },
    { type: "text", question: "المشروع بتاعك فكرته إيه ومين جمهوره؟" },
    { type: "text", question: "تحب شكل البراند يبقى عامل إزاي؟ (كلاسي – شبابي – مودرن – فخم...)." },
    { type: "text", question: "فيه ألوان أو فونتات معينة نفسك نستخدمها؟" },
    { type: "text", question: "عندك منافسين عايز تطلع شكل أحسن منهم؟ ابعتهملي." },
    { type: "text", question: "تحب الهوية تشمل إيه؟ (كارت – ورق رسمي – ظرف – بروفايل – بانرات...)." },
    { type: "text", question: "فيه براندات بتحب شكل شغلهم أو الهواية بتاعتهم؟" },
    { type: "text", question: "تحب نكتب سلوغان أو نساعدك تختار واحد؟" },
    { type: "text", question: "تحب البراند يكون ليه شخصية معينة؟ (مرحة – جد – أنيقة...)." },
    { type: "text", question: "أي تفاصيل إضافية تحب أراعيها في التصميم؟" }
  ],

  D: [
    { type: "text", question: "عايز الكارت يكون ليك شخصيًا ولا لكل الفريق؟" },
    { type: "text", question: "اكتبلي البيانات اللي لازم تكون على الكارت (اسم – وظيفة – رقم – إيميل – موقع...)." },
    { type: "text", question: "تحب التصميم يكون وش واحد ولا وشين؟" },
    { type: "text", question: "فيه مقاسات معينة أو شكل معين في دماغك؟ (أفقي – رأسي – مربع...)." },
    { type: "text", question: "اللوجو والهوية عندك ولا أبدأ من الصفر؟" },
    { type: "text", question: "تحب الشكل يكون رسمي ولا مودرن شبابي؟" },
    { type: "text", question: "فيه ألوان معينة في دماغك؟" },
    { type: "text", question: "تحب يكون فيه QR كود؟ ولو آه، عايز يودّي على إيه؟" },
    { type: "text", question: "هيتطبع ولا ديزاين ديجيتال بس؟" },
    { type: "text", question: "فيه كروت عاجباك تبعتهالي كمثال؟" }
  ],

  E: [
    { type: "text", question: "نوع الكامبين إيه؟ (إطلاق منتج – أوفر – موسم – توعية...)." },
    { type: "text", question: "هدف الحملة إيه؟ (مبيعات – تفاعل – انتشار...)." },
    { type: "text", question: "بتستهدف مين بالضبط؟" },
    { type: "text", question: "بتحب نستخدم ستايل معين؟ (واقعي – موشن – جرافيك...)." },
    { type: "text", question: "هتتعرض فين؟ (سوشيال ميديا – مطبوعات – أوت دور...)." },
    { type: "text", question: "فيه فكرة أو ثيم معين في دماغك؟" },
    { type: "text", question: "عايز نحط سلوغان أو مسج معينة؟" },
    { type: "text", question: "المدة الزمنية للحملة قد إيه؟" },
    { type: "text", question: "عايز كام قطعة تصميم؟ (بوستات – فيديوهات – بانرات...)." },
    { type: "text", question: "فيه أمثلة أو براندات شفت عندهم كامبين عجبتك؟" }
  ]
};


startBtn.addEventListener("click", () => {
  hero.style.display = "none";
  container.style.display = "flex";
  renderQuestion(firstQuestion);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && hero.style.display !== "none") {
    startBtn.click();
  }
});

window.addEventListener('DOMContentLoaded', () => {
  const savedAnswers = localStorage.getItem('allAnswers');
  if (savedAnswers) {
    allAnswers = JSON.parse(savedAnswers);
  }

  const savedIndex = localStorage.getItem('currentQuestionIndex');
  if (savedIndex !== null) {
    renderTextQuestion(firstQuestionArray, parseInt(savedIndex));
  }
});



const app = document.querySelector('.hero-text');

const typewriter = new Typewriter(app, {
    loop: false,      
    delay: 50,       
    cursor: ''       
});

typewriter
  .typeString('Hello There !!')
  .start();


setTimeout(() => {
  openDiv.style.display = 'none'; 
}, 400 + 500); 

function showToast(message, duration = 3000) {
  const container = document.querySelector('.toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerText = message;
  container.appendChild(toast);

  setTimeout(() => toast.classList.add('show'), 100);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => container.removeChild(toast), 300);
  }, duration);
}

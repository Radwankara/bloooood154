
// // مصفوفة المتبرعين (قاعدة البيانات الوهمية)
// const db = {
//     donors: [
//         { id: 1, name: "أحمد محمد علي", blood: "A+", city: "القاهرة", phone: "01001234567", weight: "75", lastDonation: "2024-01-01" },
//         { id: 2, name: "سارة إبراهيم", blood: "O-", city: "الجيزة", phone: "01119876543", weight: "62", lastDonation: "2023-12-15" },
//         { id: 3, name: "محمود حسن", blood: "B+", city: "الإسكندرية", phone: "01223334444", weight: "88", lastDonation: "2024-02-10" }
//     ]
// };

// const cities = ["القاهرة", "الجيزة", "الإسكندرية", "المنصورة", "أسيوط", "طنطا"];
// const bloodTypes = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

// const views = {
//     home: () => `
//         <header class="relative min-h-[80vh] flex items-center bg-slate-900 overflow-hidden">
//             <img src="https://images.unsplash.com/photo-1615461066841-6116e61058f4?q=80&w=1920" class="absolute inset-0 w-full h-full object-cover opacity-30">
//             <div class="container mx-auto px-6 z-10 text-center md:text-right">
//                 <h1 class="text-5xl md:text-7xl font-black text-white mb-6">تبرعك <span class="text-red-500">حياة</span> لغيرك</h1>
//                 <p class="text-xl text-slate-300 mb-10 max-w-2xl">أول منصة مصرية متكاملة لربط المتبرعين بالمرضى بأمان وسرعة.</p>
//                 <div class="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
//                     <button onclick="safeNavigate('register')" class="bg-red-600 text-white px-10 py-4 rounded-full font-bold text-lg shadow-glow">ابدأ الآن كمتبرع</button>
//                     <button onclick="safeNavigate('search')" class="bg-white/10 text-white px-10 py-4 rounded-full font-bold text-lg backdrop-blur-md border border-white/20">ابحث عن متبرع</button>
//                 </div>
//             </div>
//         </header>

        

// <section class="relative py-20 overflow-hidden bg-white">
//     <div class="container mx-auto px-6 relative z-10">
//         <div class="flex flex-col lg:flex-row items-center gap-12">
            
//             <div class="lg:w-1/2 text-right animate__animated animate__fadeInRight">
//                 <span class="bg-red-100 text-red-600 px-4 py-1 rounded-full text-sm font-bold mb-4 inline-block">عمل خير .. ينقذ حياة</span>
//                 <h2 class="text-4xl lg:text-5xl font-black text-slate-900 mb-6 leading-tight">
//                     خليك سبب في <span class="text-red-600 underline decoration-red-200">رجوع ضحكة</span> لمريض محتاج
//                 </h2>
//                 <p class="text-lg text-slate-600 mb-8 leading-relaxed">
//                     هدفنا بسيط.. نوصل المتبرع بالمحتاج بأسرع وقت. التبرع بالدم مش بس إجراء طبي، ده أسمى معاني الإنسانية. سجل بياناتك وخليك دايمًا جاهز للمساعدة، لأن كل ثانية بتفرق في حياة غيرك.
//                 </p>
                
//                 <div class="grid grid-cols-3 gap-4 mb-8">
//                     <div class="text-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
//                         <div class="text-2xl font-bold text-red-600 tracking-tight counter" data-target="5000">0</div>
//                         <div class="text-xs text-slate-500 font-bold">بطل شارك معانا</div>
//                     </div>
//                     <div class="text-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
//                         <div class="text-2xl font-bold text-red-600 tracking-tight counter" data-target="1200">0</div>
//                         <div class="text-xs text-slate-500 font-bold">أمل رجع لأسرة</div>
//                     </div>
//                     <div class="text-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
//                         <div class="text-2xl font-bold text-red-600 tracking-tight counter" data-target="27">0</div>
//                         <div class="text-xs text-slate-500 font-bold">كل شبر في مصر</div>
//                     </div>
//                 </div>
//             </div>

//             <div class="lg:w-1/2 animate__animated animate__fadeInLeft">
//                 <div class="relative group">
//                     <div class="absolute -inset-4 bg-gradient-to-r from-orange-400 to-red-500 rounded-[2rem] blur-2xl opacity-10 group-hover:opacity-20 transition duration-500"></div>
                    
//                     <div class="relative">
//                         <img src="https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?q=80&w=1000&auto=format&fit=crop" 
//                              alt="Humanity and Help" 
//                              class="rounded-[2rem] shadow-2xl w-full h-[450px] object-cover transform transition duration-700 group-hover:scale-[1.02]">
                        
//                         <div class="absolute -bottom-6 -right-6 md:right-10 bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-xl border border-white/50 animate-float hidden md:block">
//                             <div class="flex items-center gap-4">
//                                 <div class="w-12 h-12 bg-red-500 rounded-2xl flex items-center justify-center text-white shadow-lg">
//                                     <i class="fa-solid fa-hand-holding-heart text-xl"></i>
//                                 </div>
//                                 <div class="text-right">
//                                     <p class="text-xs text-slate-500 font-bold">مبادرة</p>
//                                     <p class="text-lg font-black text-slate-800">نبض واحد</p>
//                                 </div>
//                             </div>
//                         </div>

//                         <div class="absolute -top-6 -left-6 bg-red-600 text-white px-6 py-3 rounded-2xl shadow-xl transform -rotate-6 hidden md:block">
//                             <p class="text-sm font-bold">تطوعك حياة <i class="fa-solid fa-star ml-1"></i></p>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//         </div>
//     </div>
// </section>



















// <section class="py-20 bg-slate-50 relative overflow-hidden">
//     <div class="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
//         <i class="fa-solid fa-droplet text-red-600 text-9xl absolute -top-10 -right-10 rotate-12"></i>
//         <i class="fa-solid fa-droplet text-red-600 text-9xl absolute bottom-20 -left-10 -rotate-12"></i>
//     </div>

//     <div class="container mx-auto px-6 relative z-10">
//         <div class="text-center mb-16 animate__animated animate__fadeInUp">
//             <h2 class="text-3xl md:text-4xl font-bold text-slate-800 mb-4">بخطوات بسيطة.. تقدر تنقذ روح</h2>
//             <p class="text-slate-500 max-w-xl mx-auto">الموضوع مش هياخد منك دقايق، بس هيفرق كتير في حياة غيرك. شوف تقدر تساعد إزاي:</p>
//         </div>

//         <div class="grid md:grid-cols-3 gap-12">
//             <div onclick="safeNavigate('register')" class="step-card group cursor-pointer text-center p-8 bg-white rounded-[2.5rem] shadow-sm hover:shadow-card transition-all duration-500 relative animate__animated animate__fadeInUp" style="animation-delay: 0.2s;">
//                 <div class="w-20 h-20 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl group-hover:bg-red-600 group-hover:text-white transition-colors duration-500 shadow-inner">
//                     <i class="fa-solid fa-user-pen"></i>
//                 </div>
//                 <div class="absolute top-6 left-6 text-5xl font-black text-slate-100 group-hover:text-red-50 transition-colors">01</div>
//                 <h3 class="text-xl font-bold mb-3 text-slate-800">سجل بياناتك</h3>
//                 <p class="text-slate-500 leading-relaxed">دخل بياناتك وفصيلة دمك عشان نضمك لقايمة الأبطال اللي مستعدين للمساعدة.</p>
//             </div>

//             <div onclick="safeNavigate('search')" class="step-card group cursor-pointer text-center p-8 bg-white rounded-[2.5rem] shadow-sm hover:shadow-card transition-all duration-500 relative animate__animated animate__fadeInUp" style="animation-delay: 0.4s;">
//                 <div class="w-20 h-20 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500 shadow-inner">
//                     <i class="fa-solid fa-magnifying-glass-chart"></i>
//                 </div>
//                 <div class="absolute top-6 left-6 text-5xl font-black text-slate-100 group-hover:text-blue-50 transition-colors">02</div>
//                 <h3 class="text-xl font-bold mb-3 text-slate-800">البحث الذكي</h3>
//                 <p class="text-slate-500 leading-relaxed">أي حد محتاج فصيلة معينة في منطقة قريبة منك هيقدر يوصلك ويطلب مساعدتك.</p>
//             </div>

//             <div onclick="safeNavigate('search')" class="step-card group cursor-pointer text-center p-8 bg-white rounded-[2.5rem] shadow-sm hover:shadow-card transition-all duration-500 relative animate__animated animate__fadeInUp" style="animation-delay: 0.6s;">
//                 <div class="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-500 shadow-inner">
//                     <i class="fa-solid fa-handshake-angle"></i>
//                 </div>
//                 <div class="absolute top-6 left-6 text-5xl font-black text-slate-100 group-hover:text-emerald-50 transition-colors">03</div>
//                 <h3 class="text-xl font-bold mb-3 text-slate-800">تواصل وأنقذ</h3>
//                 <p class="text-slate-500 leading-relaxed">هيوصلك إشعار بالطلب، وبكل بساطة تقدر تتواصل وتتبرع وتكون سبب في نجاة إنسان.</p>
//             </div>
//         </div>
        
//         <div class="mt-16 text-center animate__animated animate__zoomIn">
//             <button onclick="safeNavigate('register')" class="group relative px-12 py-4 bg-slate-900 text-white font-bold rounded-2xl shadow-xl overflow-hidden">
//                 <span class="relative z-10">ابدأ رحلة الخير دلوقتي</span>
//                 <div class="absolute inset-0 bg-red-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
//             </button>
//         </div>
//     </div>
// </section>
























//         <section class="py-20 container mx-auto px-6 grid md:grid-cols-3 gap-8">
//             <div class="bg-white p-8 rounded-3xl shadow-card text-center cursor-pointer" onclick="safeNavigate('terms')">
//                 <div class="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl hover:bg-red-600 hover:text-white transition"><i class="fa-solid fa-list-check"></i></div>
//                 <h3 class="text-xl font-bold mb-2">شروط التبرع</h3>
//                 <p class="text-slate-500">تعرف على المتطلبات الصحية الأساسية قبل البدء.</p>
//             </div>
//             <div class="bg-white p-8 rounded-3xl shadow-card text-center cursor-pointer" onclick="safeNavigate('benefits')">
//                 <div class="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl hover:bg-blue-600 hover:text-white transition"><i class="fa-solid fa-notes-medical"></i></div>
//                 <h3 class="text-xl font-bold mb-2">فوائد التبرع</h3>
//                 <p class="text-slate-500">اكتشف كيف يجدد التبرع صحتك الجسدية والنفسية.</p>
//             </div>
//             <div class="bg-white p-8 rounded-3xl shadow-card text-center cursor-pointer" onclick="safeNavigate('risks')">
//                 <div class="w-16 h-16 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl hover:bg-orange-600 hover:text-white transition"><i class="fa-solid fa-triangle-exclamation"></i></div>
//                 <h3 class="text-xl font-bold mb-2">موانع التبرع</h3>
//                 <p class="text-slate-500">حالات طبية تمنعك من التبرع مؤقتاً أو دائماً.</p>
//             </div>
//         </section>























//     `,

//     terms: () => `
//      <section class="py-24 bg-slate-50 relative overflow-hidden" id="donation-conditions">
//     <div class="absolute -top-24 -left-24 w-96 h-96 bg-red-100 rounded-full blur-3xl opacity-50"></div>

//     <div class="container mx-auto px-6 relative z-10 text-right">
//         <div class="text-center mb-16 animate__animated animate__fadeInUp">
//             <span class="bg-red-600 text-white px-4 py-1 rounded-full text-xs font-bold mb-4 inline-block shadow-lg">معلومات تهمك</span>
//             <h2 class="text-3xl md:text-5xl font-black text-slate-900 mb-4">شروط <span class="text-red-600 underline decoration-red-200">التبرع بالدم</span></h2>
//             <p class="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
//                 قبل ما تقرر تتبرع، لازم تتأكد إن الشروط دي مطابقة ليك عشان نضمن سلامتك وسلامة المريض اللي هيستقبل الدم.
//             </p>
//         </div>

//         <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
//             <div class="condition-card group bg-white p-8 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100 hover:-translate-y-2">
//                 <div class="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:bg-red-600 group-hover:text-white transition-all shadow-inner">
//                     <i class="fa-solid fa-cake-candles"></i>
//                 </div>
//                 <h3 class="text-xl font-bold mb-3 text-slate-800">العمر المناسب</h3>
//                 <p class="text-slate-500 text-sm leading-relaxed">
//                     لازم يكون عمرك بين <span class="font-bold text-red-600">18 و 65 سنة</span>، وده السن القانوني والطبي المسموح بيه.
//                 </p>
//             </div>

//             <div class="condition-card group bg-white p-8 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100 hover:-translate-y-2">
//                 <div class="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-inner">
//                     <i class="fa-solid fa-weight-scale"></i>
//                 </div>
//                 <h3 class="text-xl font-bold mb-3 text-slate-800">الوزن المثالي</h3>
//                 <p class="text-slate-500 text-sm leading-relaxed">
//                     لازم وزنك ملقلش عن <span class="font-bold text-blue-600">50 كيلو جرام</span>، عشان تكون صحتك قوية وتقدر تتبرع بأمان.
//                 </p>
//             </div>

//             <div class="condition-card group bg-white p-8 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100 hover:-translate-y-2">
//                 <div class="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-inner">
//                     <i class="fa-solid fa-heart-pulse"></i>
//                 </div>
//                 <h3 class="text-xl font-bold mb-3 text-slate-800">صحتك العامة</h3>
//                 <p class="text-slate-500 text-sm leading-relaxed">
//                     مهم تكون حالتك الصحية مستقرة، ومعندكش أمراض مزمنة أو معدية، وضغط دمك يكون في المعدل الطبيعي.
//                 </p>
//             </div>

//             <div class="condition-card group bg-white p-8 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100 hover:-translate-y-2">
//                 <div class="w-16 h-16 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:bg-orange-600 group-hover:text-white transition-all shadow-inner">
//                     <i class="fa-solid fa-hourglass-half"></i>
//                 </div>
//                 <h3 class="text-xl font-bold mb-3 text-slate-800">آخر تبرع</h3>
//                 <p class="text-slate-500 text-sm leading-relaxed">
//                     لازم يكون فات على الأقل <span class="font-bold text-orange-600">3 شهور</span> من آخر مرة تبرعت فيها، عشان جسمك يعوض كرات الدم.
//                 </p>
//             </div>

//         </div>

//         <div class="mt-16 bg-gradient-to-r from-red-600 to-red-700 p-8 rounded-[2.5rem] text-white flex flex-col md:flex-row items-center gap-8 shadow-2xl animate__animated animate__zoomIn">
//             <div class="bg-white/20 p-5 rounded-3xl backdrop-blur-md">
//                 <i class="fa-solid fa-lightbulb text-4xl animate-pulse"></i>
//             </div>
//             <div>
//                 <h4 class="text-2xl font-bold mb-2">نصيحة مهمة قبل التبرع:</h4>
//                 <p class="text-red-50 leading-relaxed opacity-90 text-lg">
//                     اشرب سوائل كتير قبل التبرع، وافطر كويس، وخد قسط كافٍ من النوم (على الأقل 6 ساعات)، وتجنب التدخين قبل التبرع بساعتين.
//                 </p>
//             </div>
//         </div>
//     </div>
// </section>











// <div class="max-w-4xl mx-auto my-10 p-1 font-sans" dir="rtl">
//     <div class="relative overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 rounded-[3rem] p-8 md:p-12 shadow-2xl">
        
//         <div class="absolute top-0 left-0 w-64 h-64 bg-red-600/20 rounded-full blur-[80px] -translate-x-1/2 -translate-y-1/2"></div>
//         <div class="absolute bottom-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-[80px] translate-x-1/2 translate-y-1/2"></div>

//         <div class="relative z-10 flex flex-col md:flex-row items-center gap-10">
            
//             <div class="w-full md:w-1/3 flex flex-col items-center justify-center space-y-6">
//                 <div class="relative w-40 h-40 flex items-center justify-center">
//                     <svg class="w-full h-full transform -rotate-90">
//                         <circle cx="80" cy="80" r="70" stroke="currentColor" stroke-width="8" fill="transparent" class="text-slate-700" />
//                         <circle cx="80" cy="80" r="70" stroke="currentColor" stroke-width="10" fill="transparent" 
//                                 class="text-red-500 stroke-dasharray-[440] stroke-dashoffset-[110] transition-all duration-1000" 
//                                 style="stroke-dasharray: 440; stroke-dashoffset: 132;" />
//                     </svg>
//                     <div class="absolute inset-0 flex flex-col items-center justify-center text-center">
//                         <span class="text-4xl font-black text-white">75%</span>
//                         <span class="text-[10px] text-slate-400 uppercase tracking-widest">نسبة الأمان</span>
//                     </div>
//                 </div>
//                 <div class="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
//                     <span class="text-red-400 text-xs font-bold">● جاهز للتبرع الآن</span>
//                 </div>
//             </div>

//             <div class="w-full md:w-2/3 text-right">
//                 <h3 class="text-2xl md:text-3xl font-bold text-white mb-6">هل تعلم ما القيمة التي تقدمها؟</h3>
                
//                 <div class="space-y-4">
//                     <div class="flex items-center gap-4 group p-3 rounded-2xl hover:bg-white/5 transition-all">
//                         <div class="w-12 h-12 shrink-0 bg-red-500/20 text-red-500 rounded-xl flex items-center justify-center text-xl group-hover:scale-110 transition">
//                             <i class="fa-solid fa-droplet"></i>
//                         </div>
//                         <div>
//                             <h4 class="text-white font-bold">450 ملليلتر فقط</h4>
//                             <p class="text-slate-400 text-sm">هذه الكمية البسيطة كفيلة بإنقاذ 3 أشخاص بالغين أو 5 أطفال.</p>
//                         </div>
//                     </div>

//                     <div class="flex items-center gap-4 group p-3 rounded-2xl hover:bg-white/5 transition-all">
//                         <div class="w-12 h-12 shrink-0 bg-blue-500/20 text-blue-500 rounded-xl flex items-center justify-center text-xl group-hover:scale-110 transition">
//                             <i class="fa-solid fa-bolt"></i>
//                         </div>
//                         <div>
//                             <h4 class="text-white font-bold">15 دقيقة من وقتك</h4>
//                             <p class="text-slate-400 text-sm">عملية التبرع لا تستغرق أكثر من ربع ساعة، لكن أثرها يمتد لسنوات.</p>
//                         </div>
//                     </div>

//                     <div class="flex items-center gap-4 group p-3 rounded-2xl hover:bg-white/5 transition-all">
//                         <div class="w-12 h-12 shrink-0 bg-emerald-500/20 text-emerald-500 rounded-xl flex items-center justify-center text-xl group-hover:scale-110 transition">
//                             <i class="fa-solid fa-shield-heart"></i>
//                         </div>
//                         <div>
//                             <h4 class="text-white font-bold">فحص طبي مجاني</h4>
//                             <p class="text-slate-400 text-sm">عند التبرع، تحصل على فحص مجاني لضغط الدم، الهيموجلوبين، وفصيلة الدم.</p>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//         </div>
//     </div>
// </div>



































//     `,

//     risks: () => `
//         <section class="py-16 container mx-auto px-6 animate__animated animate__fadeIn">
//             <h2 class="text-4xl font-black text-center mb-12">موانع <span class="text-orange-600">التبرع بالدم</span></h2>
//             <div class="max-w-3xl mx-auto space-y-4">
//                 <div class="flex items-start gap-4 p-5 bg-white rounded-xl shadow-sm border-r-4 border-orange-500">
//                     <i class="fa-solid fa-ban text-orange-500 mt-1"></i>
//                     <div>
//                         <h4 class="font-bold">الموانع الدائمة:</h4>
//                         <p class="text-slate-600">مثل أمراض القلب المزمنة، الفشل الكلوي، أو الإصابة بفيروسات نقص المناعة.</p>
//                     </div>
//                 </div>
//                 <div class="flex items-start gap-4 p-5 bg-white rounded-xl shadow-sm border-r-4 border-orange-500">
//                     <i class="fa-solid fa-clock-rotate-left text-orange-500 mt-1"></i>
//                     <div>
//                         <h4 class="font-bold">الموانع المؤقتة:</h4>
//                         <p class="text-slate-600">مثل إجراء جراحة قريبة (6 أشهر)، أخذ مضادات حيوية، أو في حالة الحمل والرضاعة.</p>
//                     </div>
//                 </div>
//             </div>
//         </section>
//     `,

//     register: () => `
//         <section class="py-16 bg-slate-50 flex items-center justify-center">
//             <div class="container mx-auto px-4 max-w-4xl bg-white rounded-3xl shadow-card overflow-hidden">
//                 <div class="p-8 md:p-12">
//                     <h2 class="text-3xl font-bold text-slate-800 mb-8 border-b-2 border-red-100 pb-4">سجل كمتبرع (أضف بصمتك)</h2>
//                     <form id="registerForm" onsubmit="handleRegister(event)" class="space-y-6">
//                         <div class="grid md:grid-cols-2 gap-6">
//                             <div><label class="block text-sm font-bold mb-2">الاسم بالكامل</label><input type="text" id="regName" required class="form-input w-full px-4 py-3 rounded-xl bg-slate-50 outline-none"></div>
//                             <div><label class="block text-sm font-bold mb-2">تاريخ الميلاد</label><input type="date" required class="form-input w-full px-4 py-3 rounded-xl bg-slate-50 outline-none"></div>
//                             <div><label class="block text-sm font-bold mb-2">النوع</label>
//                                 <select required class="form-input w-full px-4 py-3 rounded-xl bg-slate-50 outline-none">
//                                     <option>ذكر</option><option>أنثى</option>
//                                 </select>
//                             </div>
//                             <div><label class="block text-sm font-bold mb-2">الوزن (كجم)</label><input type="number" id="regWeight" required min="50" class="form-input w-full px-4 py-3 rounded-xl bg-slate-50 outline-none"></div>
//                             <div><label class="block text-sm font-bold mb-2">الفصيلة</label>
//                                 <select id="regBlood" class="form-input w-full px-4 py-3 rounded-xl bg-slate-50 outline-none">
//                                     ${bloodTypes.map(t => `<option>${t}</option>`).join('')}
//                                 </select>
//                             </div>
//                             <div><label class="block text-sm font-bold mb-2">المدينة</label>
//                                 <select id="regCity" class="form-input w-full px-4 py-3 rounded-xl bg-slate-50 outline-none">
//                                     ${cities.map(c => `<option>${c}</option>`).join('')}
//                                 </select>
//                             </div>
//                             <div><label class="block text-sm font-bold mb-2">رقم الهاتف</label><input type="tel" id="regPhone" required class="form-input w-full px-4 py-3 rounded-xl bg-slate-50 outline-none" placeholder="01xxxxxxxxx"></div>
//                             <div><label class="block text-sm font-bold mb-2">آخر تاريخ تبرع (إن وجد)</label><input type="date" id="regLastDate" class="form-input w-full px-4 py-3 rounded-xl bg-slate-50 outline-none"></div>
//                         </div>
//                         <button type="submit" class="w-full bg-red-600 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-red-700 transition">إتمام التسجيل</button>
//                     </form>
//                 </div>
//             </div>
//         </section>
//     `,

//     search: () => `
//         <section class="py-16 container mx-auto px-4 min-h-screen">
//             <div class="text-center mb-12">
//                 <h2 class="text-4xl font-bold mb-4">البحث عن متبرع</h2>
//                 <p class="text-slate-500">اختر الفصيلة والمدينة للعثور على أقرب متبرع لك.</p>
//             </div>
//             <div class="bg-white p-6 rounded-3xl shadow-card max-w-4xl mx-auto mb-12 grid md:grid-cols-3 gap-6 items-end">
//                 <div><label class="text-sm font-bold block mb-2">الفصيلة</label>
//                     <select id="sBlood" class="w-full p-3 rounded-xl bg-slate-50 border border-slate-200">
//                         <option value="all">الكل</option>
//                         ${bloodTypes.map(t => `<option>${t}</option>`).join('')}
//                     </select>
//                 </div>
//                 <div><label class="text-sm font-bold block mb-2">المدينة</label>
//                     <select id="sCity" class="w-full p-3 rounded-xl bg-slate-50 border border-slate-200">
//                         <option value="all">الكل</option>
//                         ${cities.map(c => `<option>${c}</option>`).join('')}
//                     </select>
//                 </div>
//                 <button onclick="handleSearch()" class="bg-slate-900 text-white font-bold py-3 rounded-xl hover:bg-red-600 transition h-[52px]">بحث الآن</button>
//             </div>
//             <div id="results" class="grid md:grid-cols-2 lg:grid-cols-3 gap-8"></div>
//         </section>
//     `,

//     login: () => `
//         <section class="py-20 flex justify-center items-center">
//             <div class="bg-white p-10 rounded-3xl shadow-card w-full max-w-md text-center">
//                 <i class="fa-solid fa-lock text-4xl text-red-500 mb-6"></i>
//                 <h2 class="text-2xl font-bold mb-6">دخول المتبرعين</h2>
//                 <form onsubmit="event.preventDefault(); showToast('تم الدخول بنجاح'); safeNavigate('home')" class="space-y-4">
//                     <input type="text" placeholder="اسم المستخدم" class="form-input w-full px-4 py-3 rounded-xl outline-none">
//                     <input type="password" placeholder="كلمة المرور" class="form-input w-full px-4 py-3 rounded-xl outline-none">
//                     <button class="w-full bg-slate-900 text-white font-bold py-3 rounded-xl">دخول</button>
//                 </form>
//             </div>
//         </section>



































        
//     `
// };

// window.safeNavigate = function(view) {
//     const root = document.getElementById('app-root');
//     root.innerHTML = views[view]();
//     window.scrollTo(0, 0);
//     if(view === 'search') handleSearch(); 
// };

// window.toggleMobileMenu = () => document.getElementById('mobile-menu').classList.toggle('hidden');

// window.showToast = (msg, type='success') => {
//     const container = document.getElementById('toast-container');
//     const div = document.createElement('div');
//     div.className = `${type === 'success' ? 'bg-emerald-600' : 'bg-red-600'} text-white px-6 py-4 rounded-2xl shadow-xl animate__animated animate__fadeInUp pointer-events-auto`;
//     div.innerHTML = `<i class="fa-solid fa-check-circle ml-2"></i> ${msg}`;
//     container.appendChild(div);
//     setTimeout(() => div.remove(), 4000);
// };

// window.handleRegister = (e) => {
//     e.preventDefault();
    
//     // جمع البيانات من المدخلات
//     const newDonor = {
//         id: db.donors.length + 1,
//         name: document.getElementById('regName').value,
//         blood: document.getElementById('regBlood').value,
//         city: document.getElementById('regCity').value,
//         phone: document.getElementById('regPhone').value,
//         weight: document.getElementById('regWeight').value,
//         lastDonation: document.getElementById('regLastDate').value || "غير مسجل"
//     };

//     // إضافة المتبرع الجديد للقائمة
//     db.donors.push(newDonor);

//     // إشعار المستخدم والتحويل لصفحة البحث لرؤية النتيجة
//     showToast('تم تسجيلك كمتبرع بنجاح! بياناتك متاحة الآن للبحث.');
//     safeNavigate('search');
// };

// window.handleSearch = () => {
//     const blood = document.getElementById('sBlood')?.value || 'all';
//     const city = document.getElementById('sCity')?.value || 'all';
//     const resultsDiv = document.getElementById('results');
    
//     if(!resultsDiv) return;

//     const filtered = db.donors.filter(d => 
//         (blood === 'all' || d.blood === blood) && 
//         (city === 'all' || d.city === city)
//     );

//     resultsDiv.innerHTML = filtered.map(d => `
//         <div class="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-card transition animate__animated animate__fadeIn">
//             <div class="flex justify-between items-start mb-4">
//                 <div class="bg-red-50 text-red-600 font-black px-4 py-2 rounded-xl text-xl">${d.blood}</div>
//                 <div class="text-slate-400 text-sm"><i class="fa-solid fa-location-dot"></i> ${d.city}</div>
//             </div>
//             <h4 class="text-xl font-bold mb-4 cursor-pointer hover:text-red-600" onclick="openOrderModal('${d.name}')">${d.name}</h4>
//             <div class="flex flex-col gap-2 text-sm text-slate-500 mb-6">
//                 <span><i class="fa-solid fa-weight-hanging ml-2"></i> الوزن: ${d.weight} كجم</span>
//                 <span><i class="fa-solid fa-calendar-check ml-2"></i> آخر تبرع: ${d.lastDonation}</span>
//             </div>
//             <button onclick="openOrderModal('${d.name}')" class="w-full bg-slate-50 hover:bg-red-600 hover:text-white text-red-600 font-bold py-3 rounded-xl transition">
//                 <i class="fa-solid fa-paper-plane ml-2"></i> اطلب الآن
//             </button>
//         </div>
//     `).join('') || '<p class="col-span-full text-center py-10 text-slate-400 font-bold">عذراً، لا يوجد متبرعين بهذه المواصفات حالياً.</p>';
// };

// window.openOrderModal = (name) => {
//     const modal = document.createElement('div');
//     modal.className = "fixed inset-0 z-[100] flex items-center justify-center p-4 modal-overlay";
//     modal.id = "order-modal";
//     modal.innerHTML = `
//         <div class="bg-white rounded-3xl p-8 max-w-md w-full animate__animated animate__zoomIn">
//             <h3 class="text-2xl font-bold mb-4">طلب تبرع عاجل</h3>
//             <p class="text-slate-600 mb-6">هل أنت متأكد من رغبتك في إرسال طلب تبرع للمتبرع <span class="font-bold text-red-600">${name}</span>؟ سيصل تنبيه فوري له.</p>
//             <div class="flex gap-4">
//                 <button onclick="confirmOrder()" class="flex-1 bg-red-600 text-white font-bold py-3 rounded-xl">نعم، أرسل الطلب</button>
//                 <button onclick="closeModal()" class="flex-1 bg-slate-100 text-slate-600 font-bold py-3 rounded-xl">إلغاء</button>
//             </div>
//         </div>
//     `;
//     document.body.appendChild(modal);
// };

// window.confirmOrder = () => {
//     closeModal();
//     showToast('تم إرسال طلبك للمتبرع بنجاح. سيتم التواصل معك قريباً.');
// };

// window.closeModal = () => document.getElementById('order-modal')?.remove();

// window.onload = () => safeNavigate('home');























































// مصفوفة المتبرعين (قاعدة البيانات الوهمية)
const db = {
    donors: [
        { id: 1, name: "أحمد محمد علي", blood: "A+", city: "القاهرة", phone: "01001234567", weight: "75", lastDonation: "2024-01-01" },
        { id: 2, name: "سارة إبراهيم", blood: "O-", city: "الجيزة", phone: "01119876543", weight: "62", lastDonation: "2023-12-15" },
        { id: 3, name: "محمود حسن", blood: "B+", city: "الإسكندرية", phone: "01223334444", weight: "88", lastDonation: "2024-02-10" }
    ]
};

const cities = ["القاهرة", "الجيزة", "الإسكندرية", "المنصورة", "أسيوط", "طنطا"];
const bloodTypes = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const views = {
    home: () => `
        <header class="relative min-h-[80vh] flex items-center bg-slate-900 overflow-hidden">
            <img src="https://images.unsplash.com/photo-1615461066841-6116e61058f4?q=80&w=1920" class="absolute inset-0 w-full h-full object-cover opacity-30">
            <div class="container mx-auto px-6 z-10 text-center md:text-right">
                <h1 class="text-5xl md:text-7xl font-black text-white mb-6">تبرعك <span class="text-red-500">حياة</span> لغيرك</h1>
                <p class="text-xl text-slate-300 mb-10 max-w-2xl">أول منصة مصرية متكاملة لربط المتبرعين بالمرضى بأمان وسرعة.</p>
                <div class="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                    <button onclick="safeNavigate('register')" class="bg-red-600 text-white px-10 py-4 rounded-full font-bold text-lg shadow-glow">ابدأ الآن كمتبرع</button>
                    <button onclick="safeNavigate('search')" class="bg-white/10 text-white px-10 py-4 rounded-full font-bold text-lg backdrop-blur-md border border-white/20">ابحث عن متبرع</button>
                </div>
            </div>
        </header>

        <section class="relative py-20 overflow-hidden bg-white">
            <div class="container mx-auto px-6 relative z-10">
                <div class="flex flex-col lg:flex-row items-center gap-12">
                    <div class="lg:w-1/2 text-right animate__animated animate__fadeInRight">
                        <span class="bg-red-100 text-red-600 px-4 py-1 rounded-full text-sm font-bold mb-4 inline-block">عمل خير .. ينقذ حياة</span>
                        <h2 class="text-4xl lg:text-5xl font-black text-slate-900 mb-6 leading-tight">
                            خليك سبب في <span class="text-red-600 underline decoration-red-200">رجوع ضحكة</span> لمريض محتاج
                        </h2>
                        <p class="text-lg text-slate-600 mb-8 leading-relaxed">
                            هدفنا بسيط.. نوصل المتبرع بالمحتاج بأسرع وقت. التبرع بالدم مش بس إجراء طبي، ده أسمى معاني الإنسانية. سجل بياناتك وخليك دايمًا جاهز للمساعدة، لأن كل ثانية بتفرق في حياة غيرك.
                        </p>
                        <div class="grid grid-cols-3 gap-4 mb-8">
                            <div class="text-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                <div class="text-2xl font-bold text-red-600 tracking-tight counter" data-target="5000">0</div>
                                <div class="text-xs text-slate-500 font-bold">بطل شارك معانا</div>
                            </div>
                            <div class="text-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                <div class="text-2xl font-bold text-red-600 tracking-tight counter" data-target="1200">0</div>
                                <div class="text-xs text-slate-500 font-bold">أمل رجع لأسرة</div>
                            </div>
                            <div class="text-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                <div class="text-2xl font-bold text-red-600 tracking-tight counter" data-target="27">0</div>
                                <div class="text-xs text-slate-500 font-bold">كل شبر في مصر</div>
                            </div>
                        </div>
                    </div>
                    <div class="lg:w-1/2 animate__animated animate__fadeInLeft">
                        <div class="relative group">
                            <div class="absolute -inset-4 bg-gradient-to-r from-orange-400 to-red-500 rounded-[2rem] blur-2xl opacity-10 group-hover:opacity-20 transition duration-500"></div>
                            <div class="relative">
                                <img src="https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?q=80&w=1000&auto=format&fit=crop" alt="Humanity and Help" class="rounded-[2rem] shadow-2xl w-full h-[450px] object-cover transform transition duration-700 group-hover:scale-[1.02]">
                                <div class="absolute -bottom-6 -right-6 md:right-10 bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-xl border border-white/50 animate-float hidden md:block">
                                    <div class="flex items-center gap-4">
                                        <div class="w-12 h-12 bg-red-500 rounded-2xl flex items-center justify-center text-white shadow-lg">
                                            <i class="fa-solid fa-hand-holding-heart text-xl"></i>
                                        </div>
                                        <div class="text-right">
                                            <p class="text-xs text-slate-500 font-bold">مبادرة</p>
                                            <p class="text-lg font-black text-slate-800">نبض واحد</p>
                                        </div>
                                    </div>
                                </div>
                                <div class="absolute -top-6 -left-6 bg-red-600 text-white px-6 py-3 rounded-2xl shadow-xl transform -rotate-6 hidden md:block">
                                    <p class="text-sm font-bold">تطوعك حياة <i class="fa-solid fa-star ml-1"></i></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="py-20 bg-slate-50 relative overflow-hidden">
            <div class="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
                <i class="fa-solid fa-droplet text-red-600 text-9xl absolute -top-10 -right-10 rotate-12"></i>
                <i class="fa-solid fa-droplet text-red-600 text-9xl absolute bottom-20 -left-10 -rotate-12"></i>
            </div>
            <div class="container mx-auto px-6 relative z-10">
                <div class="text-center mb-16 animate__animated animate__fadeInUp">
                    <h2 class="text-3xl md:text-4xl font-bold text-slate-800 mb-4">بخطوات بسيطة.. تقدر تنقذ روح</h2>
                    <p class="text-slate-500 max-w-xl mx-auto">الموضوع مش هياخد منك دقايق، بس هيفرق كتير في حياة غيرك. شوف تقدر تساعد إزاي:</p>
                </div>
                <div class="grid md:grid-cols-3 gap-12">
                    <div onclick="safeNavigate('register')" class="step-card group cursor-pointer text-center p-8 bg-white rounded-[2.5rem] shadow-sm hover:shadow-card transition-all duration-500 relative animate__animated animate__fadeInUp" style="animation-delay: 0.2s;">
                        <div class="w-20 h-20 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl group-hover:bg-red-600 group-hover:text-white transition-colors duration-500 shadow-inner">
                            <i class="fa-solid fa-user-pen"></i>
                        </div>
                        <div class="absolute top-6 left-6 text-5xl font-black text-slate-100 group-hover:text-red-50 transition-colors">01</div>
                        <h3 class="text-xl font-bold mb-3 text-slate-800">سجل بياناتك</h3>
                        <p class="text-slate-500 leading-relaxed">دخل بياناتك وفصيلة دمك عشان نضمك لقايمة الأبطال اللي مستعدين للمساعدة.</p>
                    </div>
                    <div onclick="safeNavigate('search')" class="step-card group cursor-pointer text-center p-8 bg-white rounded-[2.5rem] shadow-sm hover:shadow-card transition-all duration-500 relative animate__animated animate__fadeInUp" style="animation-delay: 0.4s;">
                        <div class="w-20 h-20 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500 shadow-inner">
                            <i class="fa-solid fa-magnifying-glass-chart"></i>
                        </div>
                        <div class="absolute top-6 left-6 text-5xl font-black text-slate-100 group-hover:text-blue-50 transition-colors">02</div>
                        <h3 class="text-xl font-bold mb-3 text-slate-800">البحث الذكي</h3>
                        <p class="text-slate-500 leading-relaxed">أي حد محتاج فصيلة معينة في منطقة قريبة منك هيقدر يوصلك ويطلب مساعدتك.</p>
                    </div>
                    <div onclick="safeNavigate('search')" class="step-card group cursor-pointer text-center p-8 bg-white rounded-[2.5rem] shadow-sm hover:shadow-card transition-all duration-500 relative animate__animated animate__fadeInUp" style="animation-delay: 0.6s;">
                        <div class="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-500 shadow-inner">
                            <i class="fa-solid fa-handshake-angle"></i>
                        </div>
                        <div class="absolute top-6 left-6 text-5xl font-black text-slate-100 group-hover:text-emerald-50 transition-colors">03</div>
                        <h3 class="text-xl font-bold mb-3 text-slate-800">تواصل وأنقذ</h3>
                        <p class="text-slate-500 leading-relaxed">هيوصلك إشعار بالطلب، وبكل بساطة تقدر تتواصل وتتبرع وتكون سبب في نجاة إنسان.</p>
                    </div>
                </div>
                <div class="mt-16 text-center animate__animated animate__zoomIn">
                    <button onclick="safeNavigate('register')" class="group relative px-12 py-4 bg-slate-900 text-white font-bold rounded-2xl shadow-xl overflow-hidden">
                        <span class="relative z-10">ابدأ رحلة الخير دلوقتي</span>
                        <div class="absolute inset-0 bg-red-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                    </button>
                </div>
            </div>
        </section>

        <section class="py-20 container mx-auto px-6 grid md:grid-cols-3 gap-8 text-center">
            <div class="bg-white p-8 rounded-3xl shadow-card cursor-pointer" onclick="safeNavigate('terms')">
                <div class="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl hover:bg-red-600 hover:text-white transition"><i class="fa-solid fa-list-check"></i></div>
                <h3 class="text-xl font-bold mb-2">شروط التبرع</h3>
                <p class="text-slate-500">تعرف على المتطلبات الصحية الأساسية قبل البدء.</p>
            </div>
            <div class="bg-white p-8 rounded-3xl shadow-card cursor-pointer" onclick="safeNavigate('benefits')">
                <div class="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl hover:bg-blue-600 hover:text-white transition"><i class="fa-solid fa-notes-medical"></i></div>
                <h3 class="text-xl font-bold mb-2">فوائد التبرع</h3>
                <p class="text-slate-500">اكتشف كيف يجدد التبرع صحتك الجسدية والنفسية.</p>
            </div>
            <div class="bg-white p-8 rounded-3xl shadow-card cursor-pointer" onclick="safeNavigate('risks')">
                <div class="w-16 h-16 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl hover:bg-orange-600 hover:text-white transition"><i class="fa-solid fa-triangle-exclamation"></i></div>
                <h3 class="text-xl font-bold mb-2">موانع التبرع</h3>
                <p class="text-slate-500">حالات طبية تمنعك من التبرع مؤقتاً أو دائماً.</p>
            </div>
        </section>
    `,

    // إضافة صفحة الفوائد هنا
   // --- صفحة فوائد التبرع (تجربة بصرية مذهلة) ---
    benefits: () => `
       

        <section class="py-32 bg-[#0a0f18] text-white relative overflow-hidden animate__animated animate__fadeIn text-right">
            
            <div class="absolute inset-0 opacity-20">
                <div class="absolute w-[500px] h-[500px] bg-red-600 rounded-full blur-[150px] -top-40 -left-40 animate-pulse"></div>
                <div class="absolute w-[400px] h-[400px] bg-blue-600 rounded-full blur-[150px] bottom-10 right-10"></div>
            </div>
            
            <div class="container mx-auto px-6 relative z-10">
                
                <div class="max-w-4xl mx-auto text-center mb-28 animate__animated animate__fadeInDown">
                    <span class="inline-block px-5 py-2 rounded-full bg-red-950 border border-red-500/30 text-red-400 font-bold text-sm mb-6 tracking-widest uppercase shadow-xl">The Hero's Reward</span>
                    <h2 class="text-6xl md:text-8xl font-black mb-8 leading-tight tracking-tighter">
                        تبرعك.. <br> <span class="text-transparent bg-clip-text bg-gradient-to-l from-red-600 via-rose-400 to-white text-glow-red">استثمار في ذاتك</span>
                    </h2>
                    <p class="text-slate-400 text-xl max-w-2xl mx-auto leading-relaxed">
                        مش بس بتنقذ حياة غيرك، أنت بتعمل "إعادة ضبط" لصحتك الجسدية والنفسية. اكتشف العائد الأقوى للتبرع.
                    </p>
                </div>

                <div class="grid lg:grid-cols-3 gap-10 items-stretch">
                    
                    <div class="group relative p-10 rounded-[3rem] bg-white/5 backdrop-blur-xl border border-white/10 hover:border-red-500/50 hover:bg-white/10 transition-all duration-700 shadow-2xl flex flex-col justify-between overflow-hidden">
                        <div class="absolute top-0 right-0 w-32 h-32 bg-red-600/10 rounded-full blur-3xl group-hover:bg-red-600/20 transition"></div>
                        <div class="relative z-10">
                            <div class="w-20 h-20 bg-gradient-to-br from-red-500 to-rose-700 text-white rounded-[2rem] flex items-center justify-center text-4xl mb-10 shadow-glow-red group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                                <i class="fa-solid fa-arrows-rotate"></i>
                            </div>
                            <h3 class="text-3xl font-black mb-5 tracking-tight">تنشيط مصانع الدم</h3>
                            <p class="text-slate-300 leading-relaxed italic text-lg text-justify">"بمجرد التبرع، يحفز الجسم نخاع العظم لإنتاج خلايا دم حمراء جديدة وأكثر كفاءة، مما يجدد نشاطك وحيويتك بشكل ملحوظ."</p>
                        </div>
                        <div class="mt-10 pt-6 border-t border-white/10 text-red-400 font-bold flex items-center gap-3">
                            <span>جسم متجدد</span> <i class="fa-solid fa-bolt animate-pulse"></i>
                        </div>
                    </div>

                    <div class="group relative p-10 rounded-[3rem] bg-gradient-to-br from-red-700 to-red-900 border border-red-500/50 hover:scale-105 transition-all duration-700 shadow-glow-red lg:-translate-y-10 flex flex-col justify-between overflow-hidden">
                        <div class="absolute -bottom-10 -left-10 opacity-10 text-[15rem]"><i class="fa-solid fa-heart-circle-check"></i></div>
                        <div class="relative z-10">
                            <div class="w-20 h-20 bg-white text-red-700 rounded-[2rem] flex items-center justify-center text-4xl mb-10 shadow-2xl">
                                <i class="fa-solid fa-shield-heart"></i>
                            </div>
                            <h3 class="text-3xl font-black mb-5 tracking-tight">درع حماية للقلب</h3>
                            <p class="text-red-100 leading-relaxed italic text-lg text-justify">"التبرع المنتظم يقلل من مستويات الحديد الزائدة في الدم، مما يحمي جدران الشرايين ويقلل خطر الإصابة بالنوبات القلبية والجلطات."</p>
                        </div>
                        <div class="mt-10 pt-6 border-t border-red-500/50 text-white font-bold flex items-center gap-3">
                            <span>قلب فولاذي</span> <i class="fa-solid fa-heart-pulse"></i>
                        </div>
                    </div>

                    <div class="group relative p-10 rounded-[3rem] bg-white/5 backdrop-blur-xl border border-white/10 hover:border-blue-500/50 hover:bg-white/10 transition-all duration-700 shadow-2xl flex flex-col justify-between overflow-hidden">
                        <div class="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl group-hover:bg-blue-600/20 transition"></div>
                        <div class="relative z-10">
                            <div class="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-700 text-white rounded-[2rem] flex items-center justify-center text-4xl mb-10 shadow-glow-blue group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500">
                                <i class="fa-solid fa-microscope"></i>
                            </div>
                            <h3 class="text-3xl font-black mb-5 tracking-tight">فحص طبي شامل</h3>
                            <p class="text-slate-300 leading-relaxed italic text-lg text-justify">"تحصل مجاناً في كل مرة على تحليل دقيق لنسبة الهيموجلوبين، فصيلة الدم، ضغط الدم، وفيروسات الكبد (B & C)، مما يطمئنك على صحتك."</p>
                        </div>
                        <div class="mt-10 pt-6 border-t border-white/10 text-blue-400 font-bold flex items-center gap-3">
                            <span>اطمئن على نفسك</span> <i class="fa-solid fa-clipboard-check animate-pulse"></i>
                        </div>
                    </div>

                </div>

                <div class="mt-28 p-12 md:p-20 rounded-[4rem] bg-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-10 animate__animated animate__fadeInUp">
                    <div class="text-right flex-1">
                        <span class="text-red-600 font-bold tracking-widest uppercase text-sm mb-2 block">VIGOR OATH</span>
                        <h4 class="text-4xl md:text-5xl font-black text-slate-950 mb-6 leading-tight">450 ملليلتر.. <br> تصنع <span class="text-red-600 underline decoration-red-200">الفرق بين الحياة والموت</span></h4>
                        <p class="text-slate-600 text-lg max-w-2xl leading-relaxed">
                            هذه الكمية البسيطة التي تتبرع بها كفيلة بإنقاذ حياة <span class="font-bold text-slate-900">3 أشخاص</span> (أم طفل، مصاب حادث، أو مريض سرطان). إنها أعظم صدقة جارية تقدمها.
                        </p>
                    </div>
                    <div class="flex flex-col items-center gap-4 text-center p-8 bg-slate-50 rounded-3xl border border-slate-100 min-w-[250px] shadow-inner">
                         <div class="text-5xl font-black text-red-600 mb-1 leading-none counter" data-target="3">0</div>
                         <p class="text-sm text-slate-500 font-bold uppercase tracking-wider">أرواح تنقذها بدمك</p>
                         <button onclick="safeNavigate('register')" class="mt-6 bg-red-600 text-white px-10 py-4 rounded-xl font-black text-lg hover:bg-slate-950 hover:scale-105 transition-all shadow-glow-red flex items-center gap-2">
                            <span>سجل الآن</span> <i class="fa-solid fa-hand-holding-heart"></i>
                         </button>
                    </div>
                </div>

            </div>
        </section>
      
    
    `,

    // --- صفحة شروط التبرع (النسخة الرهيبة والمبهرة) ---
    terms: () => `
        <section class="py-24 bg-slate-50 relative overflow-hidden animate__animated animate__fadeIn">
            
            <div class="absolute top-0 right-0 w-96 h-96 bg-red-100 rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2"></div>
            <div class="absolute bottom-0 left-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-30 translate-y-1/2 -translate-x-1/2"></div>

            <div class="container mx-auto px-6 relative z-10 text-right">
                
                <div class="max-w-4xl mx-auto text-center mb-20">
                    <h2 class="text-5xl md:text-7xl font-black text-slate-900 mb-8 leading-tight">
                        شروط <span class="text-red-600 relative inline-block">
                            الانضمام 
                            <svg class="absolute -bottom-2 left-0 w-full h-3 text-red-200" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 25 0 50 5 T 100 5" fill="none" stroke="currentColor" stroke-width="4"/></svg>
                        </span> للأبطال
                    </h2>
                    <p class="text-slate-500 text-xl font-medium leading-relaxed">
                        قبل ما تبدأ رحلتك في إنقاذ الأرواح، اتأكد إن "محركك الجسدي" مستعد وجاهز. دي المعايير اللي بتخليك بطل حقيقي.
                    </p>
                </div>

                <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                    ${[
                        { id: "01", title: "العمر الذهبي", value: "18 - 65 سنة", icon: "fa-cake-candles", color: "from-red-500 to-rose-600", shadow: "shadow-red-200", desc: "السن اللي جسمك فيه بيبقى في قمة قدرته على تجديد الخلايا." },
                        { id: "02", title: "الوزن القوي", value: "+50 كجم", icon: "fa-bolt", color: "from-blue-500 to-indigo-600", shadow: "shadow-blue-200", desc: "وزنك هو مخزون الطاقة اللي بيحافظ على توازنك أثناء التبرع." },
                        { id: "03", title: "نبض الحياة", value: "مستقر", icon: "fa-heart-pulse", color: "from-emerald-500 to-teal-600", shadow: "shadow-emerald-200", desc: "ضغط دم متزن ونبض منتظم يعني رحلة تبرع آمنة وسهلة." },
                        { id: "04", title: "قوة الدم", value: "هيموجلوبين سليم", icon: "fa-droplet", color: "from-orange-500 to-amber-600", shadow: "shadow-orange-200", desc: "نسبة حديد كافية عشان تفضل نشيط بعد ما تخلص مهمتك." }
                    ].map(item => `
                        <div class="group relative bg-white p-8 rounded-[2.5rem] shadow-xl hover:shadow-2xl transition-all duration-500 border border-slate-100 overflow-hidden">
                            <div class="absolute top-0 left-0 w-2 h-full bg-gradient-to-b ${item.color}"></div>
                            <div class="text-5xl font-black text-slate-50 mb-4 group-hover:text-slate-100 transition-colors">${item.id}</div>
                            <div class="w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} ${item.shadow} text-white flex items-center justify-center text-2xl mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                                <i class="fa-solid ${item.icon}"></i>
                            </div>
                            <h3 class="text-xl font-black text-slate-800 mb-2">${item.title}</h3>
                            <div class="text-lg font-bold text-slate-900 mb-3">${item.value}</div>
                            <p class="text-slate-500 text-sm leading-relaxed">${item.desc}</p>
                        </div>
                    `).join('')}
                </div>

                <div class="flex flex-col lg:flex-row gap-8 items-stretch">
                    
                    <div class="lg:w-2/3 bg-slate-900 rounded-[3rem] p-10 md:p-16 text-white relative overflow-hidden shadow-2xl">
                        <div class="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                            <svg width="100%" height="100%"><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" stroke-width="1"/></pattern><rect width="100%" height="100%" fill="url(#grid)" /></svg>
                        </div>
                        
                        <h3 class="text-3xl font-black mb-10 relative z-10 flex items-center gap-4">
                            <span class="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-sm">!</span>
                            قائمة الـ 24 ساعة قبل المهمة
                        </h3>
                        
                        <div class="grid md:grid-cols-2 gap-8 relative z-10">
                            <div class="flex gap-5">
                                <div class="text-emerald-400 text-2xl"><i class="fa-solid fa-bed"></i></div>
                                <div>
                                    <h4 class="font-bold mb-1">قسط كافٍ من الراحة</h4>
                                    <p class="text-slate-400 text-sm italic">6-8 ساعات نوم بتخلي جسمك في وضع الاستعداد المثالي.</p>
                                </div>
                            </div>
                            <div class="flex gap-5">
                                <div class="text-blue-400 text-2xl"><i class="fa-solid fa-glass-water"></i></div>
                                <div>
                                    <h4 class="font-bold mb-1">الترطيب المستمر</h4>
                                    <p class="text-slate-400 text-sm italic">اشرب لتر مية زيادة قبل ما تشرفنا بـ ساعتين.</p>
                                </div>
                            </div>
                            <div class="flex gap-5">
                                <div class="text-orange-400 text-2xl"><i class="fa-solid fa-utensils"></i></div>
                                <div>
                                    <h4 class="font-bold mb-1">وجبة خفيفة</h4>
                                    <p class="text-slate-400 text-sm italic">ابعد عن الدهون الدسمة، وخليك في السهل والسريع.</p>
                                </div>
                            </div>
                            <div class="flex gap-5">
                                <div class="text-red-400 text-2xl"><i class="fa-solid fa-ban-smoke"></i></div>
                                <div>
                                    <h4 class="font-bold mb-1">ممنوع التدخين</h4>
                                    <p class="text-slate-400 text-sm italic">وقف تدخين قبل التبرع بـ ساعتين عشان جودة الأكسجين.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="lg:w-1/3 bg-white border-4 border-red-600 rounded-[3rem] p-10 flex flex-col justify-center text-center shadow-xl">
                        <div class="w-20 h-20 bg-red-50 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl animate-bounce">
                            <i class="fa-solid fa-hand-holding-heart"></i>
                        </div>
                        <h4 class="text-2xl font-black text-slate-900 mb-4">جاهز تكون بطل؟</h4>
                        <p class="text-slate-500 mb-8">خطوة واحدة بتفصلك عن إنقاذ حياة 3 أشخاص بدمك.</p>
                        <button onclick="safeNavigate('register')" class="w-full bg-red-600 text-white font-black py-5 rounded-2xl shadow-glow hover:scale-105 transition-all">سجل بياناتك الآن</button>
                    </div>

                </div>

            </div>
        </section>
    


    `,

    risks: () => `
        
        <section class="py-20 bg-white animate__animated animate__fadeIn">
            <div class="container mx-auto px-6 max-w-6xl text-right">
                
                <div class="text-center mb-16">
                    <span class="bg-orange-100 text-orange-600 px-6 py-2 rounded-full text-sm font-bold mb-4 inline-block shadow-sm">دليل السلامة</span>
                    <h2 class="text-4xl md:text-6xl font-black text-slate-900 mb-6">موانع <span class="text-orange-600">التبرع بالدم</span></h2>
                    <p class="text-slate-500 text-xl max-w-2xl mx-auto leading-relaxed">
                        سلامتك هي أولويتنا. هناك حالات تمنع التبرع مؤقتاً لحمايتك، وحالات تمنعه دائماً لسلامة المستلم.
                    </p>
                </div>

                <div class="grid lg:grid-cols-2 gap-12">
                    
                    <div class="space-y-6">
                        <div class="flex items-center gap-4 mb-8">
                            <div class="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center text-white shadow-lg rotate-3">
                                <i class="fa-solid fa-circle-xmark text-2xl"></i>
                            </div>
                            <h3 class="text-3xl font-black text-slate-800">موانع دائمة</h3>
                        </div>
                        
                        <div class="grid gap-4">
                            ${[
                                { title: "الأمراض المزمنة", desc: "مثل الفشل الكلوي، السكري المعتمد على الأنسولين، أو أمراض القلب.", icon: "fa-heart-pulse" },
                                { title: "الأمراض الفيروسية", desc: "الإصابة بفيروس نقص المناعة (HIV) أو الفيروسات الكبدية الوبائية.", icon: "fa-virus" },
                                { title: "الأورام السرطانية", desc: "أي تاريخ مرضي مع الأورام الخبيثة يمنع التبرع بصفة دائمة.", icon: "fa-dna" }
                            ].map(item => `
                                <div class="group p-6 rounded-3xl bg-slate-50 border-2 border-transparent hover:border-red-100 hover:bg-white hover:shadow-xl transition-all duration-300">
                                    <div class="flex items-start gap-5">
                                        <div class="text-red-500 text-2xl mt-1 group-hover:scale-125 transition-transform"><i class="fa-solid ${item.icon}"></i></div>
                                        <div>
                                            <h4 class="font-bold text-xl text-slate-800 mb-2">${item.title}</h4>
                                            <p class="text-slate-500 leading-relaxed">${item.desc}</p>
                                        </div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <div class="space-y-6">
                        <div class="flex items-center gap-4 mb-8">
                            <div class="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center text-white shadow-lg -rotate-3">
                                <i class="fa-solid fa-clock-rotate-left text-2xl"></i>
                            </div>
                            <h3 class="text-3xl font-black text-slate-800">موانع مؤقتة</h3>
                        </div>

                        <div class="grid gap-4">
                            ${[
                                { title: "العمليات الجراحية", desc: "يجب الانتظار لمدة 6 أشهر إلى سنة بعد إجراء أي عملية جراحية.", icon: "fa-bed-pulse" },
                                { title: "الأدوية والمضادات", desc: "التوقف عن المضادات الحيوية لمدة أسبوع على الأقل قبل التبرع.", icon: "fa-pills" },
                                { title: "الحمل والرضاعة", desc: "تمنع السيدة من التبرع طوال فترة الحمل وحتى 6 أشهر بعد الولادة.", icon: "fa-person-breastfeeding" },
                                { title: "خلع الأسنان", desc: "يمنع التبرع لمدة أسبوع بعد خلع الأسنان أو تنظيف اللثة العميق.", icon: "fa-tooth" }
                            ].map(item => `
                                <div class="group p-6 rounded-3xl bg-slate-50 border-2 border-transparent hover:border-orange-100 hover:bg-white hover:shadow-xl transition-all duration-300">
                                    <div class="flex items-start gap-5">
                                        <div class="text-orange-500 text-2xl mt-1 group-hover:scale-125 transition-transform"><i class="fa-solid ${item.icon}"></i></div>
                                        <div>
                                            <h4 class="font-bold text-xl text-slate-800 mb-2">${item.title}</h4>
                                            <p class="text-slate-500 leading-relaxed">${item.desc}</p>
                                        </div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                </div>

                <div class="mt-20 p-8 rounded-[3rem] bg-slate-900 text-white text-center relative overflow-hidden"ب>
                    <div class="absolute top-0 right-0 opacity-10"><i class="fa-solid fa-quote-right text-9xl"></i></div>
                    <h3 class="text-2xl font-bold mb-4 relative z-10">عندك شك في حالة معينة؟</h3>
                    <p class="text-slate-400 mb-6 relative z-10">الطبيب المسؤول في مركز التبرع هو صاحب القرار النهائي بعد فحصك.</p>
                   <button 
    onclick="window.open('https://wa.me/201000000000?text=أهلاً بك في منصة نبض واحد.. أود الاستفسار عن التبرع بالدم', '_blank')" 
    class="bg-white text-slate-900 px-8 py-3 rounded-full font-bold hover:bg-red-600 hover:text-white transition-all relative z-10 shadow-lg">
    تواصل مع طبيب
</button>
                </div>

            </div>
        </section>
    
    `,

    register: () => `
        <section class="py-16 bg-slate-50 flex items-center justify-center">
            <div class="container mx-auto px-4 max-w-4xl bg-white rounded-3xl shadow-card overflow-hidden">
                <div class="p-8 md:p-12">
                    <h2 class="text-3xl font-bold text-slate-800 mb-8 border-b-2 border-red-100 pb-4">سجل كمتبرع (أضف بصمتك)</h2>
                    <form id="registerForm" onsubmit="handleRegister(event)" class="space-y-6">
                        <div class="grid md:grid-cols-2 gap-6 text-right">
                            <div><label class="block text-sm font-bold mb-2">الاسم بالكامل</label><input type="text" id="regName" required class="form-input w-full px-4 py-3 rounded-xl bg-slate-50 outline-none"></div>
                            <div><label class="block text-sm font-bold mb-2">تاريخ الميلاد</label><input type="date" required class="form-input w-full px-4 py-3 rounded-xl bg-slate-50 outline-none"></div>
                            <div><label class="block text-sm font-bold mb-2">النوع</label><select required class="form-input w-full px-4 py-3 rounded-xl bg-slate-50 outline-none"><option>ذكر</option><option>أنثى</option></select></div>
                            <div><label class="block text-sm font-bold mb-2">الوزن (كجم)</label><input type="number" id="regWeight" required min="50" class="form-input w-full px-4 py-3 rounded-xl bg-slate-50 outline-none"></div>
                            <div><label class="block text-sm font-bold mb-2">الفصيلة</label><select id="regBlood" class="form-input w-full px-4 py-3 rounded-xl bg-slate-50 outline-none">${bloodTypes.map(t => `<option>${t}</option>`).join('')}</select></div>
                            <div><label class="block text-sm font-bold mb-2">المدينة</label><select id="regCity" class="form-input w-full px-4 py-3 rounded-xl bg-slate-50 outline-none">${cities.map(c => `<option>${c}</option>`).join('')}</select></div>
                            <div><label class="block text-sm font-bold mb-2">رقم الهاتف</label><input type="tel" id="regPhone" required class="form-input w-full px-4 py-3 rounded-xl bg-slate-50 outline-none" placeholder="01xxxxxxxxx"></div>
                            <div><label class="block text-sm font-bold mb-2">آخر تاريخ تبرع (إن وجد)</label><input type="date" id="regLastDate" class="form-input w-full px-4 py-3 rounded-xl bg-slate-50 outline-none"></div>
                        </div>
                        <button type="submit" class="w-full bg-red-600 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-red-700 transition">إتمام التسجيل</button>
                    </form>
                </div>
            </div>
        </section>
    `,

    search: () => `
        <section class="py-16 container mx-auto px-4 min-h-screen text-right">
            <div class="text-center mb-12">
                <h2 class="text-4xl font-bold mb-4">البحث عن متبرع</h2>
                <p class="text-slate-500">اختر الفصيلة والمدينة للعثور على أقرب متبرع لك.</p>
            </div>
            <div class="bg-white p-6 rounded-3xl shadow-card max-w-4xl mx-auto mb-12 grid md:grid-cols-3 gap-6 items-end">
                <div><label class="text-sm font-bold block mb-2">الفصيلة</label><select id="sBlood" class="w-full p-3 rounded-xl bg-slate-50 border border-slate-200"><option value="all">الكل</option>${bloodTypes.map(t => `<option>${t}</option>`).join('')}</select></div>
                <div><label class="text-sm font-bold block mb-2">المدينة</label><select id="sCity" class="w-full p-3 rounded-xl bg-slate-50 border border-slate-200"><option value="all">الكل</option>${cities.map(c => `<option>${c}</option>`).join('')}</select></div>
                <button onclick="handleSearch()" class="bg-slate-900 text-white font-bold py-3 rounded-xl hover:bg-red-600 transition h-[52px]">بحث الآن</button>
            </div>
            <div id="results" class="grid md:grid-cols-2 lg:grid-cols-3 gap-8"></div>
        </section>
    `,

    login: () => `
        <section class="py-20 flex justify-center items-center">
            <div class="bg-white p-10 rounded-3xl shadow-card w-full max-w-md text-center">
                <i class="fa-solid fa-lock text-4xl text-red-500 mb-6"></i>
                <h2 class="text-2xl font-bold mb-6">دخول المتبرعين</h2>
                <form onsubmit="event.preventDefault(); showToast('تم الدخول بنجاح'); safeNavigate('home')" class="space-y-4">
                    <input type="text" placeholder="اسم المستخدم" class="form-input w-full px-4 py-3 rounded-xl outline-none">
                    <input type="password" placeholder="كلمة المرور" class="form-input w-full px-4 py-3 rounded-xl outline-none">
                    <button class="w-full bg-slate-900 text-white font-bold py-3 rounded-xl">دخول</button>
                </form>
            </div>
        </section>
    `
};

window.safeNavigate = function(view) {
    const root = document.getElementById('app-root');
    if(root && views[view]) {
        root.innerHTML = views[view]();
        window.scrollTo(0, 0);
        if(view === 'search') handleSearch(); 
    }
};

window.toggleMobileMenu = () => document.getElementById('mobile-menu').classList.toggle('hidden');

window.showToast = (msg, type='success') => {
    const container = document.getElementById('toast-container');
    if(!container) return;
    const div = document.createElement('div');
    div.className = `${type === 'success' ? 'bg-emerald-600' : 'bg-red-600'} text-white px-6 py-4 rounded-2xl shadow-xl animate__animated animate__fadeInUp pointer-events-auto`;
    div.innerHTML = `<i class="fa-solid fa-check-circle ml-2"></i> ${msg}`;
    container.appendChild(div);
    setTimeout(() => div.remove(), 4000);
};

window.handleRegister = (e) => {
    e.preventDefault();
    const newDonor = {
        id: db.donors.length + 1,
        name: document.getElementById('regName').value,
        blood: document.getElementById('regBlood').value,
        city: document.getElementById('regCity').value,
        phone: document.getElementById('regPhone').value,
        weight: document.getElementById('regWeight').value,
        lastDonation: document.getElementById('regLastDate').value || "غير مسجل"
    };
    db.donors.push(newDonor);
    showToast('تم تسجيلك كمتبرع بنجاح! بياناتك متاحة الآن للبحث.');
    safeNavigate('search');
};

window.handleSearch = () => {
    const blood = document.getElementById('sBlood')?.value || 'all';
    const city = document.getElementById('sCity')?.value || 'all';
    const resultsDiv = document.getElementById('results');
    if(!resultsDiv) return;
    const filtered = db.donors.filter(d => (blood === 'all' || d.blood === blood) && (city === 'all' || d.city === city));
    resultsDiv.innerHTML = filtered.map(d => `
        <div class="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-card transition animate__animated animate__fadeIn text-right">
            <div class="flex justify-between items-start mb-4">
                <div class="bg-red-50 text-red-600 font-black px-4 py-2 rounded-xl text-xl">${d.blood}</div>
                <div class="text-slate-400 text-sm"><i class="fa-solid fa-location-dot"></i> ${d.city}</div>
            </div>
            <h4 class="text-xl font-bold mb-4 cursor-pointer hover:text-red-600" onclick="openOrderModal('${d.name}')">${d.name}</h4>
            <div class="flex flex-col gap-2 text-sm text-slate-500 mb-6">
                <span><i class="fa-solid fa-weight-hanging ml-2"></i> الوزن: ${d.weight} كجم</span>
                <span><i class="fa-solid fa-calendar-check ml-2"></i> آخر تبرع: ${d.lastDonation}</span>
            </div>
            <button onclick="openOrderModal('${d.name}')" class="w-full bg-slate-50 hover:bg-red-600 hover:text-white text-red-600 font-bold py-3 rounded-xl transition">
                <i class="fa-solid fa-paper-plane ml-2"></i> اطلب الآن
            </button>
        </div>
    `).join('') || '<p class="col-span-full text-center py-10 text-slate-400 font-bold">عذراً، لا يوجد متبرعين بهذه المواصفات حالياً.</p>';
};

window.openOrderModal = (name) => {
    const modal = document.createElement('div');
    modal.className = "fixed inset-0 z-[100] flex items-center justify-center p-4 modal-overlay bg-black/50";
    modal.id = "order-modal";
    modal.innerHTML = `
        <div class="bg-white rounded-3xl p-8 max-w-md w-full animate__animated animate__zoomIn text-right">
            <h3 class="text-2xl font-bold mb-4">طلب تبرع عاجل</h3>
            <p class="text-slate-600 mb-6">هل أنت متأكد من رغبتك في إرسال طلب تبرع للمتبرع <span class="font-bold text-red-600">${name}</span>؟ سيصل تنبيه فوري له.</p>
            <div class="flex gap-4">
                <button onclick="confirmOrder()" class="flex-1 bg-red-600 text-white font-bold py-3 rounded-xl">نعم، أرسل الطلب</button>
                <button onclick="closeModal()" class="flex-1 bg-slate-100 text-slate-600 font-bold py-3 rounded-xl">إلغاء</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
};

window.confirmOrder = () => {
    closeModal();
    showToast('تم إرسال طلبك بنجاح للمتبرع.');
};

window.closeModal = () => {
    const modal = document.getElementById('order-modal');
    if(modal) modal.remove();
};

window.onload = () => {
    // هنا بتحدد الصفحة اللي عايزها تفتح أول ما الموقع يحمل
    // مثلاً لو عايز يدخل على صفحة البحث عن متبرع فوراً:
    renderPage('search'); 
};



// تشغيل الموقع تلقائيًا عند فتح ملف HTML
document.addEventListener("DOMContentLoaded", () => {
    if (typeof safeNavigate === "function") {
        safeNavigate("home");
    }
});
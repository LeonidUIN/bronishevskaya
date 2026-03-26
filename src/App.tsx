import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Check, ChevronRight, ChevronLeft, FileText, Send, Plus, Minus, X, Instagram, Mic, GraduationCap, Clock, Users } from 'lucide-react';

export default function App() {
  const [timeLeft, setTimeLeft] = useState({ days: 1, hours: 8, minutes: 13, seconds: 58 });
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59, minutes_dec: prev.minutes - 1 };
        // Simplified for demo
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#1A0505] text-white pt-10 md:pt-0">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 items-center min-h-[80vh] md:min-h-screen relative z-10">
          <div className="space-y-6 md:space-y-8 py-12 md:py-20">
            <div className="flex justify-between items-start">
              <div className="text-sm md:text-base font-medium tracking-widest uppercase opacity-80">
                Аліна<br />Бронішевська
              </div>
              <div className="text-right">
                <div className="text-brand-gold font-bold text-lg md:text-xl">04.04.26</div>
                <div className="text-[10px] uppercase tracking-widest opacity-60">старт</div>
              </div>
            </div>

            <div className="relative inline-block">
              <div className="paper-texture px-6 py-4 md:px-12 md:py-8 border-2 border-brand-gold/30 shadow-2xl transform -rotate-1">
                <h1 className="text-4xl md:text-7xl lg:text-8xl font-black text-brand-red leading-none tracking-tighter">
                  ГОЛОС ЖІНКИ
                </h1>
              </div>
              <img 
                src="https://cdn.prod.website-files.com/62c69397541d657b2a32be26/69ba79877abadabe93acefa9_ChatGPT%20Image%2018%20%D0%BB%D1%8E%D1%82.%202026%20%D1%80.%2C%2021_18_25%203.png" 
                alt="" 
                className="absolute -top-6 -right-6 w-12 md:w-20 opacity-80"
                referrerPolicy="no-referrer"
              />
            </div>

            <p className="text-lg md:text-2xl font-light max-w-md leading-relaxed opacity-90">
              Місце, де народжується твоя впевненість, проявленість і свобода
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a 
                href="#plan" 
                className="bg-brand-red hover:bg-red-800 text-white px-8 py-4 rounded-full text-center font-bold tracking-wider transition-all transform hover:scale-105 shadow-lg"
              >
                ЗАПИСАТИСЯ НА КУРС
              </a>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
              <div>
                <div className="text-[10px] uppercase tracking-widest opacity-50 mb-1">формат</div>
                <div className="text-xl font-medium">онлайн</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-widest opacity-50 mb-1">тривалість</div>
                <div className="text-xl font-medium">8 тижнів</div>
              </div>
            </div>
          </div>

          <div className="relative h-full flex items-end justify-center md:justify-end">
            <motion.img 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              src="https://cdn.prod.website-files.com/62c69397541d657b2a32be26/69b3d8a03fe190e11ca027fb_hero-girl.avif" 
              alt="Аліна Бронішевська" 
              className="w-full max-w-[500px] md:max-w-none md:h-[90vh] object-contain object-bottom"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 hero-gradient pointer-events-none md:hidden"></div>
          </div>
        </div>
      </section>

      {/* Checkboxes Section */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-brand-red">
            Який результат бажаєте отримати від курсу?
          </h2>
          
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-4">
            {[
              "Говорити вільно й упевнено",
              "Перестати соромитися свого голосу в записі",
              "Навчитися проявлятися вільно, без внутрішнього ступору",
              "Перестати зменшувати себе поруч із сильними чи статусними людьми",
              "Навчитися голосно й чітко заявляти про себе",
              "Перестати боятися оцінки, осуду і чужої думки",
              "Навчитися тримати і витримувати увагу і впевнено презентувати себе",
              "Відчути самоцінність, внутрішню опору і впевненось в собі",
              "Відчути більше внутрішньої безпеки, спокою",
              "Навчитися казати «ні», тримати кордони й обирати себе",
              "Вийти на новий рівень проявленості, реалізації, грошей і свободи"
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 group cursor-pointer">
                <div className="mt-1 w-5 h-5 border-2 border-brand-red rounded flex-shrink-0 flex items-center justify-center group-hover:bg-brand-red/10 transition-colors">
                  <Check className="w-4 h-4 text-brand-red opacity-0 group-hover:opacity-100" />
                </div>
                <span className="text-lg leading-tight">{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button className="bg-brand-red text-white px-10 py-4 rounded-full font-bold hover:bg-red-800 transition-colors shadow-lg">
              ПЕРЕВІРИТИ, ЧИ ПІДІЙДЕ КУРС
            </button>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-20 bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-black text-center mb-16 text-brand-red tracking-tighter">
            ОЧІКУВАНИЙ РЕЗУЛЬТАТ ПІСЛЯ НАВЧАННЯ
          </h2>

          <div className="space-y-24">
            {/* Result 1 */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://cdn.prod.website-files.com/62c69397541d657b2a32be26/69b3d8a22a62d2d8b5a9b7e5_result-1.avif" 
                  alt="" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-6">
                <h3 className="text-2xl md:text-3xl font-bold text-brand-red">ВНУТРІШНІ ЗМІНИ</h3>
                <ul className="space-y-4">
                  {[
                    "Замість постійних сумнівів — глибока самоцінність.",
                    "Внутрішній спокій і безпека, які не залежать від зовнішніх обставин.",
                    "Життя та проявленість без огляду на чужу думку чи страх засудження.",
                    "Перехід зі стану «маленької дівчинки» у стан впевненої Дорослої жінки.",
                    "Вміння тримати власні кордони та впевнено казати «ні»."
                  ].map((text, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-brand-red flex-shrink-0 mt-1" />
                      <span className="text-lg opacity-80">{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Result 2 */}
            <div className="grid md:grid-cols-2 gap-12 items-center md:flex-row-reverse">
              <div className="space-y-6 md:order-1">
                <h3 className="text-2xl md:text-3xl font-bold text-brand-red">СОЦІАЛЬНІ ЗМІНИ</h3>
                <ul className="space-y-4">
                  {[
                    "Ви більше не ховаєтеся — ви стаєте помітною та яскравою.",
                    "Ваше слово має вагу, а голос — силу, до якої прислухаються.",
                    "Ви самі керуєте своїм життям, а не обставини керують вами.",
                    "Вміння тримати увагу аудиторії та доносити свої сенси.",
                    "Відчуття природності та свободи у спілкуванні з будь-яким оточенням."
                  ].map((text, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-brand-red flex-shrink-0 mt-1" />
                      <span className="text-lg opacity-80">{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl overflow-hidden shadow-2xl md:order-2">
                <img 
                  src="https://cdn.prod.website-files.com/62c69397541d657b2a32be26/69b3d8a2764abc6254531f26_result-2.avif" 
                  alt="" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Result 3 */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://cdn.prod.website-files.com/62c69397541d657b2a32be26/69b4446a5143e0c8d8fcfeac_Rectangle%20128.avif" 
                  alt="" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-6">
                <h3 className="text-2xl md:text-3xl font-bold text-brand-red">ПРОФЕСІЙНІ ЗМІНИ</h3>
                <ul className="space-y-4">
                  {[
                    "Ви звучите і поводитеся як жінка, яку сприймають серйозно.",
                    "Чітке донесення своїх думок та ідей без зайвих слів.",
                    "Внутрішній дозвіл собі на великі гроші, визнання та нові можливості.",
                    "Перехід на рівень життя, якого ви давно варті, завдяки внутрішній силі.",
                    "Впевнена самопрезентація, що відкриває шлях до нових досягнень."
                  ].map((text, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-brand-red flex-shrink-0 mt-1" />
                      <span className="text-lg opacity-80">{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recommendation Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-black text-brand-red mb-12 tracking-tighter">
            Навчання Аліни Бронішевської РЕКОМЕНДУЮТЬ
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <div key={i} className="aspect-square rounded-2xl overflow-hidden shadow-md hover:scale-105 transition-transform">
                <img 
                  src={`https://cdn.prod.website-files.com/62c69397541d657b2a32be26/69b3d8a1${i === 1 ? 'efadb63dcc31a914' : i === 2 ? 'e7b599b3ecdff702' : i === 3 ? 'b00b86b0c03941af' : i === 4 ? '60f44f9ce42a43a5' : i === 5 ? '21fb0e7e2ca1a31e' : i === 6 ? 'f873be33eb1ab647' : i === 7 ? 'a421bf241f6edcdf' : '6e4306f8db8d02ae'}_reccomend-${i}.avif`} 
                  alt="" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center gap-4">
            <a 
              href="#" 
              className="flex items-center gap-3 bg-brand-red text-white px-8 py-4 rounded-full font-bold hover:bg-red-800 transition-all shadow-lg"
            >
              <FileText className="w-6 h-6" />
              ОТРИМАТИ РОЗКЛАД І ПРОГРАМУ КУРСУ
            </a>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-[#1A0505] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-4 text-center md:text-left">
              <p className="text-lg md:text-xl opacity-70">На курсах Аліни Бронішевської навчалося понад</p>
              <h2 className="text-6xl md:text-9xl font-black text-brand-gold leading-none">22 000</h2>
              <p className="text-2xl md:text-4xl font-medium">людей</p>
            </div>
            <div className="flex-1 relative">
              <div className="grid grid-cols-4 gap-1 opacity-40">
                {Array.from({ length: 16 }).map((_, i) => (
                  <div key={i} className="aspect-square bg-white/10 rounded-sm"></div>
                ))}
              </div>
              <img 
                src="https://cdn.prod.website-files.com/62c69397541d657b2a32be26/69b9c123c89dd86301a63449_ChatGPT%20Image%2018%20%D0%BB%D1%8E%D1%82.%202026%20%D1%80.%2C%2021_18_25%203.png" 
                alt="" 
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 md:w-48"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Program Section */}
      <section id="program" className="py-20 bg-[#FDFBF7]">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-black text-center mb-16 text-brand-red tracking-tighter">
            ПРОГРАМА НАВЧАННЯ
          </h2>

          <div className="space-y-6">
            {[
              { title: "Переднавчання", content: "Як ефективно навчатися й дійти до результату, а не зійти з пів шляху. Як активувати словниковий запас, щоб мовлення лилося вільно й без ступору." },
              { title: "Тіло жінки, яка говорить вільно", content: "Все починається з тіла. Саме тіло або дає вам свободу, або створює затиск, тремтіння, напругу і невпевненість." },
              { title: "Енергія голосу", content: "Голос може бути пласким, затиснутим і непомітним, а може бути живим, глибоким, енергійним. Голосом, до якого прислухаються." },
              { title: "Самоцінність, а також: опора й цілісність", content: "Цей модуль про головне: чому навіть сильна, розумна й талановита жінка може почуватися недостатньою, сумніватися в собі, зменшуватися поруч із іншими і втрачати свою силу." },
              { title: "Видимість, публічність і проявленість", content: "Багатьом жінкам є що сказати, але вони не можуть вільно проявлятися, говорити на камеру, тримати й витримувати увагу й заявляти про себе." },
              { title: "Внутрішня безпека", content: "Жива лекція зі психологом + питання-відповіді. Без внутрішньої безпеки неможливо вільно говорити, проявлятися, бути спокійною й жити без постійної напруги і страху." },
              { title: "Жіноча реалізація, гроші і свобода", content: "Модуль із психологом, коучем Юлією Козачковою. Побачити власну силу. Перестати зменшувати себе в бажаннях, грошах і масштабі життя.", badge: "Майстер та VIP" },
              { title: "ЖИТТЯ БЕЗ СТРАХІВ І СУМНІВІВ", content: "Модуль із коучем рівня MCC Наталею Кушнаренко. Чому ви гальмуєте, навіть коли знаєте, що робити і як це виправити. Як прийти до життя своєї мрії.", badge: "Майстер та VIP" }
            ].map((module, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-brand-red/5 hover:shadow-md transition-shadow">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="bg-brand-red text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Модуль {idx + 1}
                  </span>
                  {module.badge && (
                    <span className="bg-brand-gold/20 text-brand-gold text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      {module.badge}
                    </span>
                  )}
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-3 text-brand-dark">{module.title}</h3>
                <p className="text-brand-dark/70 leading-relaxed">{module.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="plan" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-black text-center mb-16 text-brand-red tracking-tighter">
            ОБЕРІТЬ ТАРИФ НАВЧАННЯ
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Basic */}
            <div className="bg-[#FDFBF7] rounded-3xl p-8 border border-brand-red/10 flex flex-col">
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2">Самостійний</h3>
                <p className="text-sm opacity-60">Доступ на 3 місяці</p>
              </div>
              <ul className="space-y-4 mb-12 flex-grow">
                {["6 модулів", "вебінар зі психологом", "живі уроки", "щоденні практики", "медитації", "домашні завдання"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check className="w-4 h-4 text-brand-red" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto space-y-4">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-bold">139 €</span>
                  <span className="text-lg opacity-40 line-through">200 €</span>
                </div>
                <button className="w-full bg-brand-red text-white py-4 rounded-xl font-bold hover:bg-red-800 transition-colors">
                  ОПЛАТИТИ
                </button>
                <button className="w-full border border-brand-red text-brand-red py-4 rounded-xl font-bold hover:bg-brand-red hover:text-white transition-all">
                  ОПЛАТИТИ ЧАСТИНАМИ
                </button>
              </div>
            </div>

            {/* Master */}
            <div className="bg-brand-red text-white rounded-3xl p-8 shadow-2xl transform md:-translate-y-4 relative overflow-hidden">
              <div className="absolute top-4 right-4 bg-brand-gold text-brand-dark text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                ПОПУЛЯРНИЙ
              </div>
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2">МАЙСТЕР</h3>
                <p className="text-sm opacity-70">Доступ на 6 місяців</p>
              </div>
              <ul className="space-y-4 mb-12 flex-grow">
                <li className="font-bold text-brand-gold">Все що в «САМОСТІЙНИЙ» +</li>
                {["8 модулів", "запитання на живих уроках", "аудіолекції", "окремий чат ком’юніті", "модуль про гроші", "модуль від коуча MCC", "3 бонусні уроки", "3 перевірки ДЗ"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check className="w-4 h-4 text-brand-gold" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto space-y-4">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-bold">259 €</span>
                  <span className="text-lg opacity-40 line-through">400 €</span>
                </div>
                <button className="w-full bg-white text-brand-red py-4 rounded-xl font-bold hover:bg-brand-gold hover:text-brand-dark transition-colors">
                  ОПЛАТИТИ
                </button>
                <button className="w-full border border-white/30 text-white py-4 rounded-xl font-bold hover:bg-white/10 transition-all">
                  ОПЛАТИТИ ЧАСТИНАМИ
                </button>
              </div>
            </div>

            {/* VIP */}
            <div className="bg-[#1A0505] text-white rounded-3xl p-8 border border-white/10 flex flex-col">
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2">VIP</h3>
                <p className="text-sm opacity-60">Доступ на 9 місяців</p>
              </div>
              <ul className="space-y-4 mb-12 flex-grow">
                <li className="font-bold text-brand-gold">Все що в «МАЙСТЕР» +</li>
                {["2 майстермайнди з Аліною", "групові практики", "окремий чат з Аліною", "3 індивідуальні сесії", "1 сесія з Аліною"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check className="w-4 h-4 text-brand-gold" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto space-y-4">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-bold">1 290 €</span>
                  <span className="text-lg opacity-40 line-through">2 000 €</span>
                </div>
                <button className="w-full bg-brand-gold text-brand-dark py-4 rounded-xl font-bold hover:bg-white transition-colors">
                  ОПЛАТИТИ
                </button>
                <button className="w-full border border-white/30 text-white py-4 rounded-xl font-bold hover:bg-white/10 transition-all">
                  ОПЛАТИТИ ЧАСТИНАМИ
                </button>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center text-sm opacity-50 max-w-2xl mx-auto">
            Оплата здійснюється у національній валюті України — гривні — за офіційним курсом Національного банку України, що діє на день здійснення платежу.
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-[#FDFBF7]">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-black text-center mb-16 text-brand-red tracking-tighter">
            ЧАСТІ ЗАПИТАННЯ
          </h2>
          
          <div className="space-y-4">
            {[
              { q: "Що після оплати?", a: "Після оплати вам автоматично приходить доступ до навчання на пошту. Перевірте папки «Спам» та «Промоакції»." },
              { q: "Чи зможу я отримати доступ пізніше?", a: "Так, після кожного вебінару ви отримаєте запис, який зможете переглянути у зручний час." },
              { q: "Чи можу я оплатити з-за кордону?", a: "Так, ви можете оплатити навчання з будь-якої країни світу, окрім Росії та Білорусі." },
              { q: "Де й у якому форматі проходить навчання?", a: "Навчання проходить у закритому телеграм-каналі. Раз на 3 дні ви отримуєте новий урок." }
            ].map((faq, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden border border-brand-red/5">
                <button 
                  onClick={() => toggleFaq(i)}
                  className="w-full flex items-center justify-between p-6 text-left font-bold text-lg hover:bg-brand-red/5 transition-colors"
                >
                  <span>{faq.q}</span>
                  {activeFaq === i ? <Minus className="w-5 h-5 text-brand-red" /> : <Plus className="w-5 h-5 text-brand-red" />}
                </button>
                {activeFaq === i && (
                  <div className="p-6 pt-0 text-brand-dark/70 leading-relaxed border-t border-brand-red/5">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-[#1A0505] text-white/60 text-sm">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">повернення</a>
            <a href="#" className="hover:text-white transition-colors">публічна оферта</a>
          </div>
          <div>© All Rights Reserved</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="hover:text-white transition-colors"><Send className="w-5 h-5" /></a>
          </div>
        </div>
      </footer>

      {/* Fixed Timer (Desktop) */}
      <div className="fixed bottom-6 right-6 z-50 hidden md:block">
        <div className="bg-brand-red text-white p-6 rounded-3xl shadow-2xl border border-white/10 flex items-center gap-6">
          <div className="space-y-1">
            <div className="text-[10px] uppercase tracking-widest opacity-70">До підвищення вартості</div>
            <div className="flex gap-2">
              <div className="timer-item bg-white/10 p-2 rounded-lg min-w-[50px] text-center">
                <div className="text-xl font-bold">{timeLeft.days}</div>
                <div className="text-[8px] uppercase">днів</div>
              </div>
              <div className="timer-item bg-white/10 p-2 rounded-lg min-w-[50px] text-center">
                <div className="text-xl font-bold">{timeLeft.hours}</div>
                <div className="text-[8px] uppercase">год</div>
              </div>
              <div className="timer-item bg-white/10 p-2 rounded-lg min-w-[50px] text-center">
                <div className="text-xl font-bold">{timeLeft.minutes}</div>
                <div className="text-[8px] uppercase">хв</div>
              </div>
              <div className="timer-item bg-white/10 p-2 rounded-lg min-w-[50px] text-center">
                <div className="text-xl font-bold">{timeLeft.seconds}</div>
                <div className="text-[8px] uppercase">сек</div>
              </div>
            </div>
          </div>
          <a href="#plan" className="bg-brand-gold text-brand-dark px-6 py-3 rounded-xl font-bold hover:bg-white transition-colors">
            Записатися
          </a>
        </div>
      </div>
    </div>
  );
}

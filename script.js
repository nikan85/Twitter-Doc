const $ = s => document.querySelector(s),
    box = (ic, t, b, c) => `<div class="box rv"><h3><i class="fa-solid ${ic}" ${c ? `style="color:${c}"` : ''}></i>${t}</h3><div class="mu">${b}</div></div>`;
const fill = (id, arr, f) => $(id).innerHTML = arr.map(f).join('');
/* data */
const toc = [['fa-circle-info', 'معرفی پروژه', 'intro'], ['fa-triangle-exclamation', 'تحویل و نکات مهم', 'notes'], ['fa-sitemap', 'موجودیت‌ها', 'ents'], ['fa-gears', 'عملکردها', 'ops'], ['fa-book-open', 'توضیحات عملکردها', 'desc'], ['fa-palette', 'رابط کاربری', 'ui'], ['fa-route', 'روند اجرا', 'flow'], ['fa-code', 'نکات پیاده‌سازی', 'impl']];
fill('#tocg', toc, t => `<a href="#${t[2]}"><i class="fa-solid ${t[0]}"></i>${t[1]}<em>#${t[2]}</em></a>`);
['نوشتن توییت (متن، تصویر، ویدئو)|fa-pen', 'پاسخ و ایجاد Thread|fa-reply', 'لایک و پست‌های محبوب|fa-heart', 'فالو و آنفالو|fa-user-plus', 'هشتگ و ترند|fa-hashtag', 'آمار تعاملات|fa-chart-simple', 'اشتراک Blue و Gold|fa-circle-check'].forEach(s => {
    const [a, b] = s.split('|');
    $('#feat').innerHTML += `<span class="chip"><i class="fa-solid ${b}"></i> ${a}</span>`
});
fill('#noteg', [['fa-bullseye', 'هدف', 'سنجش درک شی‌گرایی و جاوا؛ رعایت محصورسازی، ارث‌بری و چندریختی در نمره اثر زیادی دارد.'], ['fa-layer-group', 'معماری MVC', 'تشخیص اینکه هر بخش در Model، View یا Controller قرار بگیرد با خودتان است.'], ['fa-star', 'موارد امتیازی', 'اجباری نیستند ولی نمرهٔ اضافه دارند؛ در صورت پیاده‌سازی باید برای ارائه مسلط باشید.'], ['fa-lightbulb', 'آزادی عمل', 'هر چیزی که صریحاً ذکر نشده، با خلاقیت شما. هر راه‌حل بدون تناقض با OOP و MVC نمرهٔ کامل می‌گیرد.'], ['fa-ban', 'تقلب', 'شباهت غیرعادی = صفر شدن نمرهٔ گیرنده و کسر ۱۰۰٪ نمرهٔ پروژه از تقلب‌دهنده.'], ['fa-calendar-check', 'تاریخ تحویل', 'توسط استاد یا TA اعلام می‌شود.']], n => box(n[0], n[1], n[2]).replace('class="box rv"', 'class="box rv" style="margin:0"'));
const F = [['Account', 'fa-id-badge', 'شناسه یکتا، نام کاربری یکتا، رمز عبور، نام و نام خانوادگی، تاریخ تولد (Date)، ایمیل، تلفن، کاور پروفایل، تاریخ عضویت'], ['User', 'fa-user', 'اعتبار حساب، توکن، بیوگرافی، لیست پست‌ها / Followers / Following / پست‌های لایک‌شده (شناسه)، نشان کاربری، Blocked'], ['Blue / Gold', 'fa-certificate', 'هر کدام نشان کاربری مخصوص خود؛ NormalUser فاقد نشان است. Admin ویژگی اضافه ندارد'], ['Post', 'fa-feather', 'شناسه، متن، فایل، شناسه نویسنده، تاریخ، هشتگ‌ها، لایک‌کننده‌ها، پست پدر، پاسخ‌ها، بازدید، لایک، Blocked، Deleted'], ['File', 'fa-file', 'مسیر فایل · Image: فرمت JPEG/PNG/SVG/WEBP · Video: کیفیت 360/720/1080، فرمت MP4/MKV/MOV/WMV، مدت'], ['Hashtag', 'fa-hashtag', 'شناسه یکتا، عنوان، لیست شناسهٔ پست‌ها'], ['Report', 'fa-flag', 'گزارش‌دهنده، محتوای گزارش‌شده، کاربر گزارش‌شده، وضعیت (WAITING / CONFIRMED / REJECTED)، توضیحات'], ['Database', 'fa-database', 'لیست همهٔ کاربرها، پست‌ها، هشتگ‌ها و گزارش‌ها']];
fill('#fieldg', F, f => box(f[1], f[0], f[2]).replace('class="box rv"', 'class="box rv" style="margin:0"'));
const O = [['کاربر', 'fa-users', 'Normal + Premium', 'var(--blue)', ['ثبت‌نام و ورود|fa-right-to-bracket', 'خروج|fa-right-from-bracket', 'مشاهده و ویرایش حساب|fa-user-pen', 'جست‌وجوی نام کاربری|fa-magnifying-glass', 'فالو / آنفالو|fa-user-plus', 'مشاهده پست بر اساس هشتگ|fa-hashtag', 'لایک پست|fa-heart', 'لیست فالورها و فالوینگ‌ها|fa-people-group', 'شارژ اعتبار|fa-coins', 'افزایش توکن|fa-arrow-right-arrow-left', 'ارتقای اشتراک|fa-gem', 'گزارش کاربر|fa-flag', 'کسر توکن|fa-circle-minus|متفاوت برای سه نوع', 'نشان کاربری|fa-certificate']],
    ['ادمین', 'fa-shield-halved', 'مدیریت سیستم', 'var(--red)', ['ورود به پنل|fa-right-to-bracket', 'آمار محبوب‌ترین پست‌ها|fa-fire', 'آمار محبوب‌ترین هشتگ‌ها|fa-chart-line', 'مشاهده پست‌ها و کاربران|fa-eye', 'مدیریت گزارش‌ها|fa-clipboard-list', 'مسدودسازی کاربر و پست|fa-user-lock']],
    ['پست', 'fa-layer-group', 'Post', 'var(--vio)', ['ایجاد پست|fa-circle-plus', 'ویرایش پست|fa-pen-to-square|مخصوص پریمیوم', 'حذف پست|fa-trash', 'جست‌وجو در متن|fa-magnifying-glass', 'اشتراک‌گذاری|fa-share-nodes', 'مرتب‌سازی|fa-arrow-down-wide-short', 'فیلتر تاریخ|fa-calendar-days|امتیازی', 'پیشنهاد پست|fa-lightbulb', 'مشاهده پاسخ‌ها|fa-comments', 'پاسخ به پست|fa-reply', 'ثبت هشتگ‌ها|fa-hashtag', 'پست‌های محبوب|fa-fire']],
    ['هشتگ', 'fa-hashtag', 'Hashtag', '#06b6d4', ['ایجاد هشتگ|fa-circle-plus', 'افزودن پست به هشتگ|fa-tag', 'حذف هشتگ|fa-trash', 'جست‌وجو در عنوان|fa-magnifying-glass', 'تعداد استفاده|fa-chart-line', 'هشتگ‌های محبوب|fa-fire']],
    ['گزارش', 'fa-flag', 'Report', 'var(--gold)', ['ایجاد گزارش|fa-circle-plus', 'تأیید گزارش|fa-circle-check', 'لغو گزارش|fa-circle-xmark', 'مشاهده گزارش|fa-eye']]];
fill('#opsg', O, g => `<div class="box rv"><h3 style="font-size:20px"><i class="fa-solid ${g[1]}" style="color:${g[3]}"></i>${g[0]} <span class="chip" style="font-size:11px">${g[2]}</span></h3><div class="opg">${g[4].map(o => {
    o = o.split('|');
    return `<div class="op"><i class="fa-solid ${o[1]}" style="color:${g[3]}"></i>${o[0]}${o[2] ? `<span class="bd">${o[2]}</span>` : ''}</div>`
}).join('')}</div></div>`);
const D = [['fa-user-plus', 'ثبت‌نام و ورود', '<ul><li>نام کاربری تکراری ⇒ پیام خطا.</li><li>ایمیل و تلفن با Regex اعتبارسنجی شوند.</li><li>کاربر تا <b>۴ هشتگ</b> محبوب انتخاب می‌کند.</li><li>همه در ابتدا کاربر عادی‌اند.</li><li>ورود: خطای «نام کاربری وجود ندارد» یا «رمز اشتباه».</li><li>امتیازی: تشخیص قوی/ضعیف بودن رمز با Regex.</li></ul>'],
    ['fa-user-pen', 'ویرایش حساب', 'نام و نام خانوادگی، بیوگرافی، ایمیل و رمز عبور قابل ویرایش‌اند.'],
    ['fa-user-group', 'فالو / آنفالو', 'با فالو، کاربر هم به Following خودش و هم به Followers طرف مقابل اضافه می‌شود؛ آنفالو برعکس.'],
    ['fa-magnifying-glass', 'جست‌وجو', 'سه نوع: متن پست، نام کاربری، هشتگ. امتیازی: جست‌وجوی لحظه‌ای و پیدا کردن پست با لینک اشتراک.'],
    ['fa-arrow-down-wide-short', 'مرتب‌سازی و فیلتر', 'بر اساس بیشترین لایک یا بیشترین بازدید. فیلتر تاریخ امتیازی است.'],
    ['fa-gem', 'خرید اشتراک', '<span class="chip">Blue ۹ دلار</span><span class="chip g">Gold ۱۹ دلار</span><br>در صورت کافی بودن اعتبار: کلاس قبلی حذف و کلاس پریمیوم جدید با اطلاعات قبلی ساخته می‌شود، تاریخ پایان اشتراک ثبت و <b>۳۰۰۰ توکن</b> شارژ می‌شود.'],
    ['fa-coins', 'افزایش و کسر توکن', 'هر ۱۰۰۰ توکن = ۱ دلار و بدون انقضا. کسر توکن در هر نوع کاربر با <b>چندریختی</b> متفاوت پیاده می‌شود (جدول پایین).'],
    ['fa-feather', 'ایجاد پست', 'توکن کم می‌شود، پست با تاریخ و زمان ثبت و به لیست کاربر اضافه می‌شود. فایل و هشتگ اختیاری است. امتیازی: تشخیص خودکار هشتگ از متن.'],
    ['fa-heart', 'لایک و Unlike', 'فقط پست دیگران؛ لایک‌ها +۱ و پست به لیست لایک‌شده‌ها اضافه می‌شود. Unlike برعکس.'],
    ['fa-share-nodes', 'اشتراک‌گذاری', 'لینک به قالب <code dir="ltr">https://x.com/Posts/&lt;PostId&gt;</code> ساخته و نمایش داده می‌شود.'],
    ['fa-lightbulb', 'پیشنهاد پست', 'حداکثر ۱۰ پست با بیشترین تطابق، بر اساس لایک‌ها، فالوینگ‌ها و هشتگ‌های انتخابی هنگام ثبت‌نام. امتیازی: الگوریتم پیشرفته.'],
    ['fa-pen-to-square', 'ویرایش و حذف پست', 'ویرایش فقط برای Blue و Gold با برچسب «ویرایش شده». حذف توسط نویسنده، Deleted=true و حذف از پروفایل، جست‌وجو و لایک‌ها.'],
    ['fa-reply', 'پاسخ به پست', 'مثل ایجاد پست، با ذخیرهٔ «شناسه پست پدر». عبارت «در پاسخ به &lt;نام کاربر&gt;» به ابتدای متن اضافه می‌شود. حداکثر ۱۰٬۰۰۰ پاسخ.'],
    ['fa-user-lock', 'مسدودسازی و گزارش‌ها', 'ادمین کاربر یا پست را قفل می‌کند (پست مخفی می‌شود اما در دیتابیس می‌ماند). تأیید گزارش ⇒ مسدودسازی + وضعیت CONFIRMED؛ رد ⇒ REJECTED.']];
fill('#acc', D, d => `<details class="rv"><summary><i class="fa-solid ${d[0]}"></i>${d[1]}</summary><div>${d[2]}</div></details>`);
const U=[
    ['ساختار کلی صفحات','Layout','ui1','ساختار پایه‌ای رابط کاربری طوری طراحی شده که پیوستگی بصری در کل برنامه حفظ شود. تمام صفحات (به‌جز ورود، ثبت‌نام و انتخاب هشتگ‌ها) از دو بخش اصلی تشکیل شده‌اند:',[['Sidebar','منوی ناوبری ثابت شامل Home، Search، Profile و New Post'],['Main Section','کاملاً پویا و محتوای هر منو را نمایش می‌دهد']]],
    ['صفحهٔ ورود و ثبت‌نام','Gateway','ui2','دروازهٔ ورود به پلتفرم و اولین بخشی است که کاربر با آن روبه‌رو می‌شود:',[['Login','دریافت Username/Email و Password و اعتبارسنجی. در صورت صحت، کاربر عادی به صفحهٔ Home و ادمین به پنل مدیریت هدایت می‌شود؛ در صورت خطا، پیام مناسب در همان صفحه نمایش داده می‌شود'],['Register','دریافت First Name، Last Name، Username، Email، Phone Number، Password و Confirm Password (همراه دکمهٔ Show/Hide). پس از ثبت، موفق بودن یا تکراری بودن اطلاعات بررسی و پیام مناسب نمایش داده می‌شود و در صورت موفقیت، کاربر به صفحهٔ «انتخاب هشتگ‌ها» می‌رود']]],
    ['داشبورد ادمین','Admin Control','ui3','',[['آمار و گزارش‌های کلی','نمایش نمودارها و ویجت‌های آماری از وضعیت کلی پلتفرم، میزان فعالیت‌ها و روند رشد شبکه'],['آمار کاربران و پست‌ها','ارائهٔ لیست کامل همهٔ کاربران ثبت‌نامی و محتواهای منتشرشده برای بررسی و مدیریت']]],
    ['مدیریت گزارش‌ها','Reports & Violations','ui4','زیرمجموعه‌ای از پنل ادمین برای رسیدگی به تخلفات:',[['بررسی گزارشات دریافتی','نمایش لیست کامل گزارش‌های ثبت‌شده توسط کاربران نسبت به پست‌ها یا حساب‌های دیگر به ادمین'],['اقدامات انضباطی','ادمین پس از بررسی محتوای گزارش می‌تواند مستقیماً از همین صفحه کاربر متخلف یا پست حاوی محتوای نامناسب را مسدود کند']]],
    ['انتخاب هشتگ‌های مورد علاقه','Personalization','ui5','',[['انتخاب هشتگ','نمایش دسته‌بندی‌ها و هشتگ‌ها در جدول ۲×۳، انتخاب حداکثر ۴ هشتگ با نمایش متمایز، حذف با کلیک مجدد، نمایش خطا در صورت انتخاب بیشتر از ۴ و انتقال به صفحهٔ Home پس از تأیید']]],
    ['صفحهٔ اصلی و تایم‌لاین','Twitter-like Feed','ui6','',[['فید محتوا','لیست عمودی روان شامل ۱۰ پست پیشنهادی یا جدیدترین پست‌های دنبال‌شوندگان'],['کارت‌های پست','هر پست در کادری مجزا شامل تصویر پروفایل، نام کاربری، حداکثر ۵۰ کاراکتر از متن پست و پیش‌نمایش کوچک مدیا (عکس یا فیلم بدون پخش خودکار)'],['نوار تعاملات','آیکون‌های لایک، پاسخ و اشتراک‌گذاری در پایین هر کارت']]],
    ['مدیریت حساب کاربری','Advanced Profile','ui7','',[['هدر و اطلاعات پایه','نمایش تصویر پروفایل، نام کاربری، بیوگرافی، آمار دنبال‌کنندگان و دنبال‌شوندگان (با قابلیت کلیک روی اعداد برای نمایش لیست)'],['بخش مالی و اشتراک','نمایش بسته‌های اشتراک (مثل Premium). در صورت انتخاب بسته، موجودی کاربر بررسی می‌شود؛ اگر اعتبار کافی باشد ارتقا انجام می‌شود و در غیر این صورت خطای کمبود موجودی نمایش داده می‌شود'],['گالری محتوا','لیست تمام پست‌های ارسالی کاربر']]],
    ['نمایهٔ سایر کاربران','Public View','ui8','',[['هدف صفحه','مشاهدهٔ اطلاعات عمومی و بررسی فعالیت‌های سایر کاربران (مشابه نمایهٔ شخصی اما بدون دسترسی ویرایشی)'],['هدر و اطلاعات پایه','عکس پروفایل، نام کاربری یکتا (@username)، بیوگرافی، تاریخ عضویت و نشان وضعیت اشتراک (پریمیوم)'],['عملیات و کنترل ارتباط','دکمه‌های دنبال کردن / لغو دنبال کردن و گزینهٔ ثبت گزارش تخلف'],['آمار شبکهٔ ارتباطی','آمار دقیق دنبال‌کنندگان و دنبال‌شوندگان (با قابلیت کلیک روی اعداد برای مشاهدهٔ لیست کاربران مرتبط)'],['محتوا و تایم‌لاین اختصاری','نمایش محتوای کاربر در قالب تب‌های تفکیک‌شده (پست‌ها، پاسخ‌ها و رسانه‌ها)']]],
    ['جست‌وجو','Explore','ui9','',[['نوار جست‌وجو','در بالاترین قسمت صفحه، با قابلیت جست‌وجوی تفکیک‌شده بر اساس نام کاربری، کلمات کلیدی موجود در متن پست‌ها یا هشتگ‌ها (انتخاب یکی از سه حالت)']]],
    ['نمایش اختصاصی پست','Post Details','ui10','',[['جزئیات کامل محتوا','نمایش متن کامل پست (بدون محدودیت کاراکتر)، نمایش مدیا در ابعاد بزرگ‌تر همراه با قابلیت پخش ویدیوها و نمایش آمار دقیق بازدید و لایک‌ها'],['بخش تعاملات کلیدی','آیکون‌های لایک، پاسخ‌دهی مستقیم و اشتراک‌گذاری'],['زیرنویس پاسخ‌ها','نمایش لیست پاسخ‌های سایر کاربران در ساختاری خطی در پایین پست اصلی']]],
    ['دنبال‌کنندگان و دنبال‌شوندگان','Network Management','ui11','',[['مدیریت ارتباطات','نمایش لیستی از کاربرانی که شخص را دنبال می‌کنند یا کاربر آن‌ها را دنبال کرده است (این صفحه معمولاً با کلیک روی اعداد موجود در پروفایل باز می‌شود)']]]];
fill('#uig',U,(u,i)=>`<button class="uic rv" data-i="${i}"><img src="img/${u[2]}.webp" alt=""><span class="pgt">${u[1]}</span><b>${u[0]}</b><em><i class="fa-solid fa-expand"></i> مشاهدهٔ جزئیات</em></button>`);
document.body.insertAdjacentHTML('beforeend','<div id="md"><div id="mp"><button id="mx" aria-label="بستن"><i class="fa-solid fa-xmark"></i></button><div id="mb"></div><div id="mn"><button id="mprev"><i class="fa-solid fa-arrow-right"></i> قبلی</button><span id="mc"></span><button id="mnext">بعدی <i class="fa-solid fa-arrow-left"></i></button></div></div></div>');
let ci=0;
function show(i,dir){ci=(i+U.length)%U.length;const u=U[ci];
    $('#mb').innerHTML=`<div class="mh"><h3>${u[0]}</h3><span class="pgt">${u[1]}</span></div><div class="uip"><img src="img/${u[2]}.webp" alt="${u[0]}"><div>${u[3]?`<p>${u[3]}</p>`:''}<ul>${u[4].map(x=>`<li><b>${x[0]}:</b> ${x[1]}</li>`).join('')}</ul></div></div>`;
    $('#mc').textContent=(ci+1).toLocaleString('fa-IR')+' از '+U.length.toLocaleString('fa-IR');
    if(dir)$('#mb').animate([{opacity:0,transform:`translateX(${dir*40}px)`},{opacity:1,transform:'none'}],{duration:350,easing:'cubic-bezier(.2,.8,.2,1)'})}
function openM(i,el){show(i);const md=$('#md'),mp=$('#mp');md.classList.add('on');document.body.style.overflow='hidden';
    md.animate([{opacity:0},{opacity:1}],{duration:300});
    const a=el.getBoundingClientRect(),b=mp.getBoundingClientRect();
    mp.animate([{transform:`translate(${a.left+a.width/2-b.left-b.width/2}px,${a.top+a.height/2-b.top-b.height/2}px) scale(${a.width/b.width})`,opacity:.2},{transform:'none',opacity:1}],{duration:500,easing:'cubic-bezier(.2,.9,.2,1)'})}
function closeM(){const md=$('#md');if(!md.classList.contains('on'))return;
    md.animate([{opacity:1},{opacity:0}],{duration:250});
    $('#mp').animate([{transform:'none',opacity:1},{transform:'scale(.92)',opacity:0}],{duration:250}).onfinish=()=>{md.classList.remove('on');document.body.style.overflow=''}}
$('#uig').addEventListener('click',e=>{const c=e.target.closest('.uic');if(c)openM(+c.dataset.i,c)});
$('#mx').onclick=closeM;$('#mprev').onclick=()=>show(ci-1,-1);$('#mnext').onclick=()=>show(ci+1,1);
$('#md').addEventListener('click',e=>{if(e.target.id==='md')closeM()});
addEventListener('keydown',e=>{if(!$('#md').classList.contains('on'))return;if(e.key==='Escape')closeM();if(e.key==='ArrowLeft')show(ci+1,1);if(e.key==='ArrowRight')show(ci-1,-1)});

const FL = [['fa-play', 'شروع برنامه', 'ادمین به‌صورت Singleton و چهار هشتگ #Education، #Sports، #News و #Iran ساخته می‌شوند.'], ['fa-door-open', 'اولین عملیات', 'ورود یا ثبت‌نام (ثبت‌نام برای همه به‌جز ادمین).'], ['fa-house', 'پنل کاربر', '۱۰ پست پیشنهادی، مشاهده و فالوی کاربران، جست‌وجو، مشاهدهٔ پست (لایک، پاسخ، اشتراک)، حساب (توکن، اشتراک، ایجاد پست، Followers/Followings).'], ['fa-shapes', 'چندریختی', 'عملیات برای هر سه نوع کاربر یکسان است؛ تفاوت‌ها با Polymorphism پیاده می‌شوند.'], ['fa-shield-halved', 'پنل ادمین', 'آمار محبوب‌ترین پست‌ها و هشتگ‌ها، لیست پست‌ها و کاربران، مدیریت گزارش‌ها، مسدودسازی و رفع مسدودیت.']];
fill('#flowg', FL, f => `<div class="box st rv"><h3><i class="fa-solid ${f[0]}"></i>${f[1]}</h3><div class="mu">${f[2]}</div></div>`);
fill('#implg', [['fa-fingerprint', 'شناسهٔ یکتا', 'شناسه‌ها داخل برنامه ساخته می‌شوند و از ورودی نمی‌آیند.'], ['fa-database', 'Database Singleton', 'همهٔ دسترسی‌ها و تغییرات فقط از طریق این کلاس.'], ['fa-diagram-project', 'UML (امتیازی)', 'قبل از کدنویسی نمودار UML کلاس‌ها را بکشید.'], ['fa-sliders', 'کنترلرهای جدا', 'برای هر موجودیت اصلی مثل UserController و PostController.'], ['fa-broom', 'کد تمیز', 'رعایت اصول شی‌گرایی و Clean Code در نمره اثر دارد.'], ['fa-window-maximize', 'JavaFX', 'رابط کاملاً گرافیکی با JavaFX، و تحویل طبق چک‌پوینت‌ها.']], n => box(n[0], n[1], n[2]).replace('class="box rv"', 'class="box rv" style="margin:0"'));
/* hero fly + tilt */
const fly = $('#fly'), tilt = $('#tilt'), logo = $('#logo'), lg = $('#lg'), cap = $('#cap'),sub = $('#sub'), hint = $('#hint');
const flt=$('#float');
const P=[['hashtag',8,12,.8],['heart',88,10,.6],['at',20,32,.3],['retweet',78,28,.9],['comment',6,54,.5],['chart-simple',92,50,.35],['share',14,80,.85],['bookmark',84,76,.55],['circle-check',50,7,.25],['bolt',50,90,.7],['heart',32,12,.2],['hashtag',68,14,.45],['at',72,88,.3],['retweet',30,88,.5],
    ['comment',95,26,.2],['chart-simple',4,32,.35],['bookmark',40,20,.8],['bolt',62,22,.25]];
P.forEach((q,n)=>{if(innerWidth<700&&n>=14)return;const el=document.createElement('i'),d=q[3];
    el.className='fa-solid fa-'+q[0];
    const v={x:q[1]+'%',y:q[2]+'%',s:(14+d*34)+'px',o:(.08+d*.3).toFixed(2),b:((1-d)*2.5).toFixed(1)+'px',d:(d*60-15).toFixed(1),t:(3+n*7%5)+'s',dl:-(n*1.3%6)+'s',a:(n%2?-1:1)*(16+n*11%28)+'px',r0:(n*37%40-20)+'deg',r1:(n*53%40-20)+'deg'};
    for(const k in v)el.style.setProperty('--'+k,v[k]);flt.appendChild(el)});
$('#word').innerHTML = [...'TWITTER'].map((c, i) => `<span style="--i:${i}" data-c="${c}">${c}</span>`).join('');

let cy0=innerHeight/2,lx0=0,ly0=0;
function measure(){const t=fly.style.transform,u=lg.style.transform;fly.style.transform=lg.style.transform='none';const r=fly.getBoundingClientRect(),q=lg.getBoundingClientRect();cy0=r.top+r.height/2;lx0=q.left+q.width/2;ly0=q.top+q.height/2;fly.style.transform=t;lg.style.transform=u}
measure();
addEventListener('resize',()=>{measure();onScroll()});
addEventListener('load',()=>{measure();onScroll()});
if(document.fonts)document.fonts.ready.then(()=>{measure();onScroll()});

function onScroll() {
    const lift=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--lift'))||0;
    const y = scrollY, h = innerHeight, p = Math.min(y / (h * .6), 1), e = 1 - Math.pow(1 - p, 3),
        k = 1 + e * (26 / fly.offsetHeight - 1);
    fly.style.transform=`translateY(${-e*(cy0-31)}px) scale(${k})`;
    const k2 = 1 + e * (40 / lg.offsetWidth - 1);
    lg.style.transform = `translate(${e * (innerWidth - 44 - lx0)}px, ${-e * (ly0 - 31)}px) scale(${k2})`;
    if (p > .25) { tilt.style.transform = ''; logo.style.translate = ''; }
    cap.style.opacity = sub.style.opacity = hint.style.opacity = Math.max(1 - p * 3, 0);
    flt.style.opacity = Math.max(1 - p * 2.5, 0);
    flt.style.visibility = p >= 1 ? 'hidden' : 'visible';
    const r=Math.min(y/(document.documentElement.scrollHeight-h),1);$('#fill').style.width=r*100+'%';$('#num').textContent=Math.round(r*100).toLocaleString('fa-IR');$('#ring').classList.toggle('done',r>=.995);
    $('#top').classList.toggle('on', y > h)
}

addEventListener('scroll', onScroll, {passive: true});
onScroll();
fly.onclick = () => scrollTo({top: 0});
lg.onclick = () => scrollTo({top: 0});
function aim(cx,cy){if(scrollY>innerHeight*.15)return;const x=cx/innerWidth-.5,y=cy/innerHeight-.5;tilt.style.transform=`rotateY(${x*38}deg) rotateX(${-y*34}deg)`;logo.style.translate=`${x*-26}px ${y*-18}px`;flt.style.setProperty('--px',x*2);flt.style.setProperty('--py',y*2)}
addEventListener('pointermove',e=>{if(e.pointerType==='mouse')aim(e.clientX,e.clientY)});
addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'){tilt.style.transform='';logo.style.translate=''}});
/* cursor */
const cur = $('#cur');
let cx = 0, cy = 0, tx = 0, ty = 0;
addEventListener('mousemove', e => {
    tx = e.clientX;
    ty = e.clientY;
    document.documentElement.style.setProperty('--mx', tx + 'px');
    document.documentElement.style.setProperty('--my', ty + 'px');
    setMode(e.target)
});
const G = {'#': ['#', '#1d9bf0'], h: ['♥', '#f91880'], a: ['@', '#a99bff']};
let mode = '#';
cur.textContent = '#';

function setMode(t) {
    const m=t.closest('#sig')?'h':t.closest('a,button')?'a':t.closest('.box,.op,summary,.chip')?'h':'#';

    if (m !== mode) {
        mode = m;
        cur.textContent = G[m][0];
        cur.style.color = G[m][1]
    }
}

addEventListener('mousedown', e => {
    burst(e.clientX, e.clientY);
    cur.style.scale = '.6'
});
addEventListener('mouseup', () => cur.style.scale = '1');

function burst(x, y) {
    const [g, c] = G[mode];
    for (let i = 0; i < 16; i++) {
        const p = document.createElement('span'), a = Math.random() * 6.28, d = 50 + Math.random() * 100,
            dx = Math.cos(a) * d, dy = Math.sin(a) * d - (mode == 'h' ? 70 : 0);
        p.textContent = g;
        p.style.cssText = `position:fixed;left:${x}px;top:${y}px;z-index:998;pointer-events:none;color:${c};font:800 ${12 + Math.random() * 18}px Vazirmatn,sans-serif`;
        document.body.appendChild(p);
        p.animate([{
            transform: 'translate(-50%,-50%) scale(.4)',
            opacity: 1
        }, {
            transform: `translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) rotate(${(Math.random() - .5) * 540}deg) scale(1.3)`,
            opacity: 0
        }], {duration: 650 + Math.random() * 450, easing: 'cubic-bezier(.1,.7,.3,1)'}).onfinish = () => p.remove()
    }
}

(function l() {
    cx += (tx - cx) * .28;
    cy += (ty - cy) * .28;
    cur.style.left = cx + 'px';
    cur.style.top = cy + 'px';
    requestAnimationFrame(l)
})();
/* reveal */
const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
        setTimeout(() => e.target.style.transitionDelay = '0s', 900)
    }
}), {threshold: .08});
document.querySelectorAll('.rv').forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 60 + 'ms';
    io.observe(el)
});
$('#top').onclick = () => scrollTo({top: 0});

/* accordion: فقط یکی باز بماند، با انیمیشن نرم */
const accs=[...document.querySelectorAll('#acc details,#uig details')];
function toggleAcc(d,open){
    const c=d.querySelector('div');
    c.style.overflow='hidden';
    c.getAnimations().forEach(a=>a.cancel());
    d.classList.toggle('on',open);
    if(open){
        d.open=true;
        c.animate([{height:0,opacity:0,paddingBottom:'0px'},{height:c.scrollHeight+'px',opacity:1,paddingBottom:'16px'}],{duration:380,easing:'cubic-bezier(.2,.8,.2,1)'});
    }else{
        c.animate([{height:c.offsetHeight+'px',opacity:1,paddingBottom:'16px'},{height:0,opacity:0,paddingBottom:'0px'}],{duration:300,easing:'ease'}).onfinish=()=>{if(!d.classList.contains('on'))d.open=false};
    }
}
accs.forEach(d=>d.querySelector('summary').addEventListener('click',e=>{
    e.preventDefault();
    const willOpen=!d.classList.contains('on');
    accs.forEach(o=>{if(o!==d&&o.parentElement===d.parentElement&&o.classList.contains('on'))
        toggleAcc(o,false)});
    toggleAcc(d,willOpen);
}));


$('#flw').onclick=e=>{const b=e.currentTarget,on=b.classList.toggle('on');b.textContent=on?'Following':'Follow'};
$('#lk').onclick=e=>{const l=e.currentTarget,on=l.classList.toggle('on');l.firstChild.className=on?'fa-solid fa-heart':'fa-regular fa-heart';$('#lkn').textContent=on?1:0};
console.log('%cNYK','font:800 42px sans-serif;color:#1d9bf0','Designed & built by NYK');

const th=$('#theme'),root=document.documentElement;
function setTheme(t){root.dataset.theme=t;th.innerHTML=t==='light'?'<i class="fa-solid fa-moon"></i>':'<i class="fa-solid fa-sun"></i>';try{localStorage.setItem('th',t)}catch(e){}}
let saved;try{saved=localStorage.getItem('th')}catch(e){}
setTheme(saved||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'));
th.onclick=()=>{root.classList.add('tt');setTheme(root.dataset.theme==='light'?'dark':'light');setTimeout(()=>root.classList.remove('tt'),500)};

/* ناوبری کناری: آیکون + کارت توییتی + بزرگ‌نمایی داک */
(function(){
    const T=[['cover','پروژهٔ درس','#AP','fa-graduation-cap','توییت دانشکده و اعضای تیم طراحی'],['toc','فهرست مطالب','#TOC','fa-list','دسترسی سریع به همهٔ بخش‌ها'],['intro','معرفی پروژه','#Intro','fa-circle-info','شبیه‌ساز X با JavaFX'],['notes','تحویل و نکات مهم','#Rules','fa-triangle-exclamation','قوانین، تقلب و نکات نمره‌دهی'],['ents','موجودیت‌ها','#Entities','fa-sitemap','درخت ارث‌بری و ویژگی‌های کلاس‌ها'],['ops','عملکردها','#Operations','fa-gears','عملیات کاربر، ادمین، پست و هشتگ'],['desc','توضیحات عملکردها','#Details','fa-book-open','شرح دقیق هر متد و جدول توکن'],['ui','رابط کاربری','#UI','fa-palette','۱۱ صفحهٔ گرافیکی همراه با نمونه'],['flow','روند اجرا','#Flow','fa-route','از شروع برنامه تا پنل ادمین'],['impl','نکات پیاده‌سازی','#Implementation','fa-code','Singleton، کنترلرها و JavaFX']];
    const el=document.createElement('nav');el.id='dots';
    el.innerHTML=T.map(t=>`<a href="#${t[0]}" aria-label="${t[1]}"><i class="fa-solid ${t[3]}"></i><em><div class="dc-h"><div class="dc-av"><i class="fa-solid ${t[3]}"></i></div><div><b>${t[1]}</b><small>${t[2]}</small></div></div><div class="dc-p">${t[4]}</div></em></a>`).join('');
    document.body.appendChild(el);
    const as=[...el.children],secs=T.map(t=>document.getElementById(t[0]));
    function upd(){
        el.classList.toggle('show',scrollY>innerHeight*.7);
        let a=0;secs.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<=innerHeight*.35)a=i});
        as.forEach((x,i)=>{x.classList.toggle('on',i===a);x.classList.toggle('past',i<a)});
        const r0=as[0].getBoundingClientRect(),r1=as[a].getBoundingClientRect();el.style.setProperty('--f',(r1.top-r0.top)+'px');}
    addEventListener('scroll',upd,{passive:true});upd();
    addEventListener('resize',upd);
    el.addEventListener('mousemove',e=>as.forEach(a=>{const r=a.getBoundingClientRect(),d=Math.abs(e.clientY-(r.top+r.height/2));a.firstChild.style.setProperty('--s',(1+Math.max(0,1-d/80)*.5).toFixed(2))}));
    el.addEventListener('mouseleave',()=>as.forEach(a=>a.firstChild.style.setProperty('--s',1)));
})();
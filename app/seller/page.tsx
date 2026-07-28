import { ShieldCheck, Star, CheckCircle2, MessageCircle, Lock } from 'lucide-react';

export default function SellerProfilePage({ params }: { params: { handle: string } }) {
  // Mock data for demo seller
  const seller = {
    businessName: "Zayn Cosmetics",
    handle: params.handle || "zayn_cosmetics",
    city: "سوسة، تونس",
    category: "مستحضرات تجميل وموضة",
    whatsappNumber: "21600000000",
    rating: "4.9",
    totalReviews: 48,
    badgeText: "بائع معتمد — هوية مؤكدة",
  };

  const reviews = [
    {
      id: 1,
      rating: 5,
      date: "منذ يومين",
      comment: "السلعة وصلتني لسوسة في 48 ساعة، الجودة ممتازة والتعامل محترم برشا!",
    },
    {
      id: 2,
      rating: 5,
      date: "منذ 4 أيام",
      comment: "شريت من عندهم للمرة الثانية، التوصيل سريع والمنتج أصلي 100%.",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-100 py-6 px-4 font-sans text-slate-800" dir="rtl">
      {/* Mobile Card Container */}
      <div className="max-w-md mx-auto bg-white rounded-3xl shadow-xl shadow-slate-200/60 overflow-hidden border border-slate-100">
        
        {/* Profile Header */}
        <div className="bg-gradient-to-b from-blue-50/80 via-blue-50/20 to-white p-6 text-center pt-8">
          
          {/* Avatar / Shield Badge */}
          <div className="relative inline-block mb-3">
            <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-black shadow-lg shadow-blue-500/30 mx-auto">
              Z
            </div>
            <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white p-1.5 rounded-full border-2 border-white shadow-sm">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>

          {/* Business Name & Handle */}
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center justify-center gap-2">
            {seller.businessName}
            <CheckCircle2 className="w-5 h-5 text-blue-600 fill-blue-600/10" />
          </h1>
          <p className="text-sm font-medium text-slate-500 mt-1">@{seller.handle} • {seller.city}</p>

          {/* Verified Badge Pill */}
          <div className="mt-4 inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-1.5 rounded-full text-xs font-bold border border-emerald-200/60 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{seller.badgeText}</span>
          </div>

          {/* Rating Summary Box */}
          <div className="mt-6 bg-slate-50/80 rounded-2xl p-4 border border-slate-100 flex items-center justify-around">
            <div className="text-center">
              <div className="flex items-center justify-center text-amber-400 gap-1">
                <Star className="w-5 h-5 fill-amber-400" />
                <span className="text-xl font-black text-slate-900">{seller.rating}</span>
              </div>
              <span className="text-xs font-medium text-slate-500">التقييم العام</span>
            </div>
            <div className="h-8 w-px bg-slate-200" />
            <div className="text-center">
              <span className="text-xl font-black text-slate-900 block">{seller.totalReviews}</span>
              <span className="text-xs font-medium text-slate-500">تقييم موثق</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="px-6 space-y-3 mb-6">
          <a 
            href={`https://wa.me/${seller.whatsappNumber}?text=مرحبا،_أريد_الطلب_من_صفحتكم_عبر_ثقة`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/25 transition-all text-sm"
          >
            <MessageCircle className="w-5 h-5" />
            أطلب الآن عبر الواتساب
          </a>
          
          <a 
            href="/review" 
            className="w-full bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold py-3 px-4 rounded-2xl flex items-center justify-center gap-2 border border-slate-200 transition-all text-xs text-center"
          >
            عندك رمز تقييم؟ أترك رأيك هنا
          </a>
        </div>

        {/* Reviews List Section */}
        <div className="px-6 pb-6 space-y-4">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            آراء الحرفاء الموثقة
          </h2>

          {reviews.map((rev) => (
            <div key={rev.id} className="p-4 bg-slate-50/80 rounded-2xl border border-slate-100 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <span className="text-[10px] font-medium text-slate-400">{rev.date}</span>
              </div>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                "{rev.comment}"
              </p>
              <div className="pt-1 flex items-center gap-1.5 text-[10px] text-emerald-600 font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                شراء موثق برمز الطلب
              </div>
            </div>
          ))}
        </div>

        {/* Legal Footer Disclaimer */}
        <div className="bg-slate-50 p-4 text-center border-t border-slate-100 text-[11px] text-slate-400 font-medium flex items-center justify-center gap-1">
          <Lock className="w-3.5 h-3.5 text-slate-400" />
          صفحة موثقة بواسطة <span className="font-bold text-slate-600">Thika.tn</span> — منصة مستقلة للتحقق
        </div>

      </div>
    </main>
  );
        }

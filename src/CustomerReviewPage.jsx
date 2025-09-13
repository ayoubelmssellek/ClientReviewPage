import React, { useState } from "react";
import { QrCode, CircleCheckBig, Wifi, Globe, Facebook, Instagram, MessageCircle, Languages } from "lucide-react";

// Translation dictionary
const translations = {
  en: {
    title: "Share your experience",
    food: "How was the food?",
    vibe: "How was the atmosphere?",
    service: "How was the service?",
    comments: "Additional comments",
    charactersLeft: "characters left",
    submit: "Submit Review",
    submitting: "Submitting...",
    thankYou: "Thank You!",
    feedback: "We appreciate your feedback for",
    venueInfo: "Venue Information",
    guestWifi: "Guest Wi-Fi",
    poweredBy: "Powered by",
    ratingRequired: "Please rate",
    commentRequired: "Please share a few words",
    reviewItem: "What are you reviewing?",
    generalExperience: "General experience",
    helpsImprove: "Your feedback helps us improve our service"
  },
  ar: {
    title: "شارك تجربتك",
    food: "كيف كانت الجودة الطعام؟",
    vibe: "كيف كانت الأجواء؟",
    service: "كيف كانت الخدمة؟",
    comments: "تعليقات إضافية",
    charactersLeft: "حرف متبقي",
    submit: "إرسال التقييم",
    submitting: "جاري الإرسال...",
    thankYou: "شكراً لك!",
    feedback: "نقدر ملاحظاتك حول",
    venueInfo: "معلومات المكان",
    guestWifi: "واي فاي الضيوف",
    poweredBy: "مشغل بواسطة",
    ratingRequired: "يرجى التقييم",
    commentRequired: "يرجى مشاركة بعض الكلمات",
    reviewItem: "ما الذي تقيمه؟",
    generalExperience: "تجربة عامة",
    helpsImprove: "ملاحظاتك تساعدنا على تحسين خدمتنا"
  },
  fr: {
    title: "Partagez votre expérience",
    food: "Comment était la nourriture?",
    vibe: "Comment était l'ambiance?",
    service: "Comment était le service?",
    comments: "Commentaires supplémentaires",
    charactersLeft: "caractères restants",
    submit: "Soumettre l'avis",
    submitting: "Envoi en cours...",
    thankYou: "Merci!",
    feedback: "Nous apprécions vos commentaires pour",
    venueInfo: "Informations sur le lieu",
    guestWifi: "Wi-Fi invité",
    poweredBy: "Propulsé par",
    ratingRequired: "Veuillez noter",
    commentRequired: "Veuillez partager quelques mots",
    reviewItem: "Que évaluez-vous?",
    generalExperience: "Expérience générale",
    helpsImprove: "Vos commentaires nous aident à améliorer notre service"
  }
};

// Face labels for each language
const faceLabels = {
  en: ["Terrible", "Poor", "Average", "Good", "Excellent"],
  ar: ["سيء جداً", "سيء", "متوسط", "جيد", "ممتاز"],
  fr: ["Terrible", "Médiocre", "Moyen", "Bon", "Excellent"]
};

export default function CustomerReviewPage({
  restaurantName,
  className,
  maxCommentLength = 500,
  minCommentLength = 10,
  onSubmit,
  brandingName = "ReviewFlow",
  products = [],
  wifiCode,
  socials
}) {
  const [language, setLanguage] = useState("en");
  const [ratings, setRatings] = useState({ food: 0, vibe: 0, service: 0 });
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [productId, setProductId] = useState(products[0]?.id ?? null);
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);

  const t = translations[language];
  const labels = faceLabels[language];

  const remaining = Math.max(0, maxCommentLength - comment.length);
  const nearingLimit = remaining <= 50;

  const faces = ["😡", "😞", "😐", "😊", "😍"];

  const validateForm = () => {
    const newErrors = {};
    if (ratings.food < 1) newErrors.food = `${t.ratingRequired}`;
    if (ratings.vibe < 1) newErrors.vibe = `${t.ratingRequired}`;
    if (ratings.service < 1) newErrors.service = `${t.ratingRequired}`;
    if (comment.trim().length < minCommentLength) newErrors.comment = t.commentRequired;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      alert("Please complete all ratings and provide feedback");
      return;
    }

    setSubmitting(true);
    setErrors({});
    try {
      const payload = { ratings, comment: comment.trim(), productId };
      if (onSubmit) await onSubmit(payload);
      else await new Promise((res) => setTimeout(res, 1200));
      setSubmitted(true);
    } catch {
      alert("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const renderFaceRating = (category, label) => (
    <div className="mb-6">
      <label className="text-gray-700 font-medium mb-3 block text-base md:text-lg">{label}</label>
      <div className="flex flex-wrap justify-between gap-2">
        {faces.map((face, index) => {
          const ratingValue = index + 1;
          const isSelected = ratings[category] === ratingValue;
          return (
            <button
              key={ratingValue}
              type="button"
              onClick={() => setRatings(prev => ({ ...prev, [category]: ratingValue }))}
              className={`flex flex-col items-center p-2 rounded-lg transition-all duration-200 min-w-[60px] ${
                isSelected 
                  ? "bg-blue-100 border-2 border-blue-300 scale-105" 
                  : "bg-gray-50 border border-gray-200 hover:bg-gray-100"
              }`}
              aria-label={`${labels[index]} - ${ratingValue} out of 5`}
            >
              <span className="text-2xl md:text-3xl mb-1">{face}</span>
              <span className="text-xs text-gray-600 text-center">{labels[index]}</span>
            </button>
          );
        })}
      </div>
      {errors[category] && <p className="mt-2 text-sm text-red-600">{errors[category]}</p>}
    </div>
  );

  if (submitted) {
    return (
      <section className={`w-full max-w-md mx-auto mt-60 bg-white rounded-2xl border border-gray-200 p-4 md:p-6 shadow-lg ${className}`}>
        <div className="flex flex-col items-center text-center gap-4">
          <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-green-100 flex items-center justify-center">
            <CircleCheckBig className="w-7 h-7 md:w-8 md:h-8 text-green-600" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900">{t.thankYou}</h2>
            <p className="text-gray-600 text-sm md:text-base">{t.feedback} {restaurantName}.</p>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200 flex items-center justify-center gap-2 text-xs md:text-sm text-gray-500">
          <QrCode className="w-4 h-4" aria-hidden="true" />
          <span>{t.poweredBy} {brandingName}</span>
        </div>
      </section>
    );
  }

  return (
    <section className={`w-full max-w-md mx-auto bg-white rounded-2xl border border-gray-200 p-4 md:p-6 shadow-lg ${className}`}>
      {/* Header with Language Selector */}
      <div className="flex items-start justify-between mb-4 md:mb-6">
        <div className="flex-1">
          <h1 className="text-xl md:text-2xl font-bold text-gray-900">{restaurantName}</h1>
          <p className="text-gray-600 mt-1 text-sm md:text-base">{t.title}</p>
        </div>
        
        {/* Language Selector */}
        <div className="relative">
          <button
            onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
            className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <Languages className="w-5 h-5 text-gray-600" />
          </button>
          
          {showLanguageDropdown && (
            <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
              <button
                onClick={() => { setLanguage("en"); setShowLanguageDropdown(false); }}
                className="w-full px-4 py-2 text-left hover:bg-gray-100 text-sm"
              >
                English
              </button>
              <button
                onClick={() => { setLanguage("ar"); setShowLanguageDropdown(false); }}
                className="w-full px-4 py-2 text-left hover:bg-gray-100 text-sm"
                dir="rtl"
              >
                العربية
              </button>
              <button
                onClick={() => { setLanguage("fr"); setShowLanguageDropdown(false); }}
                className="w-full px-4 py-2 text-left hover:bg-gray-100 text-sm"
              >
                Français
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6" noValidate>
        {/* Product/Service */}
        {products.length > 0 && (
          <div>
            <label htmlFor="product" className="text-gray-700 font-medium mb-2 block text-base md:text-lg">
              {t.reviewItem}
            </label>
            <select
              id="product"
              value={productId ?? "general"}
              onChange={(e) => setProductId(e.target.value === "general" ? null : e.target.value)}
              className="w-full p-2 md:p-3 border border-gray-300 rounded-lg text-sm md:text-base"
              dir={language === "ar" ? "rtl" : "ltr"}
            >
              <option value="general">{t.generalExperience}</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
        )}

        {/* Food Rating */}
        {renderFaceRating("food", t.food)}

        {/* Vibe Rating */}
        {renderFaceRating("vibe", t.vibe)}

        {/* Service Rating */}
        {renderFaceRating("service", t.service)}

        {/* Comment */}
        <div>
          <div className="flex items-baseline justify-between mb-2">
            <label htmlFor="comment" className="text-gray-700 font-medium text-base md:text-lg">
              {t.comments}
            </label>
            <span className={`text-xs md:text-sm ${nearingLimit ? "text-red-600" : "text-gray-500"}`}>
              {remaining} {t.charactersLeft}
            </span>
          </div>
          <textarea
            id="comment"
            placeholder="Share any additional thoughts about your experience..."
            value={comment}
            onChange={(e) => {
              const next = e.target.value.slice(0, maxCommentLength);
              setComment(next);
              if (errors.comment) setErrors((prev) => ({ ...prev, comment: undefined }));
            }}
            rows={4}
            className={`w-full p-2 md:p-3 border rounded-lg resize-none text-sm md:text-base ${
              errors.comment ? "border-red-500" : "border-gray-300"
            }`}
            dir={language === "ar" ? "rtl" : "ltr"}
          />
          {errors.comment && <p className="mt-2 text-sm text-red-600">{errors.comment}</p>}
        </div>

        {/* Submit */}
        <div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full h-12 text-base font-medium rounded-lg bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {submitting ? (
              <span className="inline-flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                {t.submitting}
              </span>
            ) : t.submit}
          </button>
          <p className="mt-3 text-center text-xs md:text-sm text-gray-500">
            {t.helpsImprove}
          </p>
        </div>
      </form>

      {/* Venue Info */}
      {(wifiCode || socials) && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <h3 className="text-sm font-medium text-gray-700 mb-3">{t.venueInfo}</h3>
          {wifiCode && (
            <div className="flex items-center gap-2 mb-3 p-3 bg-gray-50 rounded-lg">
              <Wifi className="w-4 h-4 text-gray-600 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium">{t.guestWifi}</p>
                <p className="text-sm text-gray-600">{wifiCode}</p>
              </div>
            </div>
          )}
          {socials && (
            <div className="flex items-center gap-3 md:gap-4 flex-wrap">
              {socials.website && (
                <a href={socials.website} target="_blank" rel="noreferrer" className="text-gray-600 hover:text-blue-600">
                  <Globe className="w-5 h-5" />
                </a>
              )}
              {socials.facebook && (
                <a href={socials.facebook} target="_blank" rel="noreferrer" className="text-gray-600 hover:text-blue-600">
                  <Facebook className="w-5 h-5" />
                </a>
              )}
              {socials.instagram && (
                <a href={socials.instagram} target="_blank" rel="noreferrer" className="text-gray-600 hover:text-pink-600">
                  <Instagram className="w-5 h-5" />
                </a>
              )}
              {socials.tiktok && (
                <a href={socials.tiktok} target="_blank" rel="noreferrer" className="text-gray-600 hover:text-black">
                  <MessageCircle className="w-5 h-5" />
                </a>
              )}
            </div>
          )}
        </div>
      )}

      {/* Branding */}
      <div className="mt-6 pt-6 border-t border-gray-200 flex items-center justify-center gap-2 text-xs md:text-sm text-gray-500">
        <QrCode className="w-4 h-4" aria-hidden="true" />
        <span>{t.poweredBy} {brandingName}</span>
      </div>
    </section>
  );
}
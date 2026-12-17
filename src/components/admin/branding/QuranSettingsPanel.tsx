// Which reciters the Quran page offers: all of them, or only Al-Husary and Al-Minshawi.
import React, { useEffect, useState } from 'react';
import { Loader2, Save } from 'lucide-react';
import { getSiteContent, saveQuranSettings } from '../../../services/data/siteContent';
import { EMPTY_QURAN, type QuranSettings } from '../../../services/data/quranSettingsRules';

export const QuranSettingsPanel: React.FC = () => {
  const [draft, setDraft] = useState<QuranSettings>(EMPTY_QURAN);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'ok' | 'error'; text: string } | null>(null);

  useEffect(() => {
    getSiteContent(true).then((c) => setDraft(c.quran));
  }, []);

  const save = async () => {
    try {
      setSaving(true);
      setMessage(null);
      setDraft(await saveQuranSettings(draft));
      setMessage({ type: 'ok', text: 'تم الحفظ. يظهر التغيير في صفحة القرآن خلال دقائق.' });
    } catch (err: any) {
      setMessage({ type: 'error', text: err?.message || 'تعذّر الحفظ.' });
    } finally {
      setSaving(false);
    }
  };

  const option = (only: boolean, text: string) => (
    <label className="flex items-center gap-3 font-semibold text-stone-900 dark:text-stone-100">
      <input type="radio" name="quran-reciters" checked={draft.onlyFeatured === only} onChange={() => setDraft({ onlyFeatured: only })} className="w-5 h-5 accent-emerald-700" />
      {text}
    </label>
  );

  return (
    <section className="bg-white dark:bg-stone-900 rounded-2xl p-6 sm:p-8 border border-stone-200 dark:border-stone-800 shadow-xs space-y-5">
      <div className="border-b border-stone-200 dark:border-stone-800 pb-4">
        <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">القرآن الكريم</h3>
        <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">اختر القرّاء الذين يظهرون للزوار في صفحة القرآن.</p>
      </div>
      <div className="space-y-3">
        {option(true, 'الشيخ الحصري والشيخ المنشاوي فقط')}
        {option(false, 'كل القرّاء')}
      </div>
      {message && (
        <p role={message.type === 'error' ? 'alert' : 'status'} className={`p-3 rounded-xl text-sm font-semibold ${message.type === 'error' ? 'bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-300' : 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300'}`}>
          {message.text}
        </p>
      )}
      <button type="button" onClick={save} disabled={saving} className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold disabled:opacity-50">
        {saving ? <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> : <Save className="w-4 h-4" aria-hidden="true" />}
        حفظ
      </button>
    </section>
  );
};

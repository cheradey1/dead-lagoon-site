import { Download, Smartphone } from 'lucide-react';
import { ANDROID_APK_DOWNLOAD_URL } from '../data/gameContent';

const INSTALL_STEPS = [
  {
    step: '01',
    title: 'Download the APK',
    text: 'Tap DOWNLOAD FOR ANDROID above to open the Google Drive download link. If Google Drive displays a large-file scan warning, tap Download anyway.',
  },
  {
    step: '02',
    title: 'Open the Downloaded File',
    text: 'When the download finishes, tap the notification or locate the .apk file in your Android Downloads folder.',
  },
  {
    step: '03',
    title: 'Allow Unknown Sources',
    text: 'If prompted by Android, open Settings for your browser or file manager and enable Allow from this source.',
  },
  {
    step: '04',
    title: 'Install & Launch',
    text: 'Tap Install, wait for setup to complete, and launch Dead Lagoon from your home screen.',
  },
];

export function DownloadSection() {
  return (
    <section
      id="download"
      className="py-16 lg:py-24 bg-[#0E1217] border-t border-white/10 scroll-mt-16"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="bg-[#151B23] border border-white/12 p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Download CTA Column */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#38BDF8] mb-3">
                <Smartphone className="w-4 h-4" />
                <span>Download</span>
              </div>
              <h2 className="font-display font-bold uppercase text-[#EEF3F8] text-[clamp(2rem,4vw,3.1rem)] leading-[1.02] tracking-[0.03em] mb-4">
                Get Dead Lagoon for Android
              </h2>
              <p className="text-sm sm:text-base text-[#B8C7D9] leading-relaxed mb-7">
                Download the Dead Lagoon Android APK directly from Google Drive and install it on
                your device.
              </p>

              <a
                href={ANDROID_APK_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[50px] px-7 py-3.5 inline-flex items-center justify-center gap-2.5 text-xs sm:text-sm font-bold tracking-[0.12em] uppercase bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#07111A] transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                <span>Download for Android</span>
              </a>

              <p className="mt-4 text-xs text-[#8A9CB0] leading-relaxed">
                External download via Google Drive. Large APK files may prompt a standard Google
                Drive virus-scan confirmation before downloading.
              </p>
            </div>

            {/* Short Android Installation Guide */}
            <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-white/10 pt-8 lg:pt-0 lg:pl-10">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#38BDF8] mb-5">
                How to Install APK on Android
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {INSTALL_STEPS.map((item) => (
                  <div key={item.step} className="space-y-1.5">
                    <span className="font-mono-tech text-xs font-semibold text-[#38BDF8]">
                      STEP {item.step}
                    </span>
                    <h3 className="font-display text-lg font-bold uppercase text-[#EEF3F8] tracking-[0.02em]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#B8C7D9] leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

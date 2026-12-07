import React from 'react';
import { Bold, Upload, Video } from 'lucide-react';
import { applyFormat } from './types';
import { CtaFormConfigEditor } from '../components/CtaFormConfigEditor';

interface Section4EvidenceEditorProps {
  badge?: string;
  setBadge?: React.Dispatch<React.SetStateAction<string>>;
  headline: string;
  setHeadline: React.Dispatch<React.SetStateAction<string>>;
  description: string;
  setDescription: React.Dispatch<React.SetStateAction<string>>;
  usp1: {
    title: string;
    image: string;
    description: string;
  };
  setUsp1: React.Dispatch<React.SetStateAction<any>>;
  usp2: {
    title: string;
    youtubeId: string;
    description: string;
    feedbackImage: string;
  };
  setUsp2: React.Dispatch<React.SetStateAction<any>>;
  usp3: {
    title: string;
    description: string;
    image: string;
    points: string[];
  };
  setUsp3: React.Dispatch<React.SetStateAction<any>>;
  usp4: {
    title: string;
    problemTitle: string;
    problemDescription: string;
    problemImage: string;
    solutionTitle: string;
    solutionDescription: string;
    solutionImage: string;
  };
  setUsp4: React.Dispatch<React.SetStateAction<any>>;
  ctaText: string;
  setCtaText: React.Dispatch<React.SetStateAction<string>>;
  formTitle?: string;
  setFormTitle?: React.Dispatch<React.SetStateAction<string>>;
  formDesc?: string;
  setFormDesc?: React.Dispatch<React.SetStateAction<string>>;
  formExtraHtml?: string;
  setFormExtraHtml?: React.Dispatch<React.SetStateAction<string>>;
  redirectThanks?: boolean;
  setRedirectThanks?: React.Dispatch<React.SetStateAction<boolean>>;
  targetUrl?: string;
  setTargetUrl?: React.Dispatch<React.SetStateAction<string>>;
  resourceTitle?: string;
  setResourceTitle?: React.Dispatch<React.SetStateAction<string>>;
  onUploadImage: (file: File, targetKey: string, onSuccess: (url: string) => void) => void;
  isUploadingImage: boolean;
  uploadingTarget: string;
}

export const Section4EvidenceEditor: React.FC<Section4EvidenceEditorProps> = ({
  headline,
  setHeadline,
  description,
  setDescription,
  usp1,
  setUsp1,
  usp2,
  setUsp2,
  usp3,
  setUsp3,
  usp4,
  setUsp4,
  ctaText,
  setCtaText,
  formTitle,
  setFormTitle,
  formDesc,
  setFormDesc,
  formExtraHtml,
  setFormExtraHtml,
  redirectThanks,
  setRedirectThanks,
  targetUrl,
  setTargetUrl,
  resourceTitle,
  setResourceTitle,
  onUploadImage,
  isUploadingImage,
  uploadingTarget
}) => {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Overview Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-3 pb-6 mb-6 border-b border-slate-100">
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold text-lg">
            04
          </div>
          <div>
            <h2 className="font-heading font-extrabold text-xl text-slate-900">
              Section 4: Evidence & Deep Dive (Bằng chứng khoa học & 4 USP)
            </h2>
            <p className="text-slate-500 text-sm">
              Nghiên cứu lực dán Dental Advisor, video Youtube dọn xi măng One-Sweep, cơ chế S-PRG và so sánh lãng phí Automix.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Tiêu đề chính
              </label>
              <div className="flex items-center gap-1.5 bg-slate-50 p-1 rounded-lg border border-slate-200">
                <button
                  type="button"
                  onClick={() => applyFormat('cyan', setHeadline)}
                  className="px-2 py-0.5 rounded text-xs font-bold text-[#00ADEF] hover:bg-white transition-colors"
                >
                  Cyan
                </button>
              </div>
            </div>
            <textarea
              rows={2}
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-purple-500 text-sm font-medium outline-none font-mono"
            />
            {/* Live Preview of Headline */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 mt-2">
              <span className="text-[10.5px] font-mono text-slate-500 font-bold uppercase tracking-wider block mb-1">
                Xem trước Tiêu đề Bằng chứng:
              </span>
              <div 
                className="font-heading font-extrabold text-lg sm:text-xl text-slate-900 leading-snug"
                dangerouslySetInnerHTML={{ __html: headline || '<span class="text-slate-400 italic text-sm">Chưa nhập tiêu đề...</span>' }}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Đoạn văn mô tả (Bảo chứng y văn vững chắc)
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-purple-500 text-sm outline-none font-mono"
            />
            {/* Live Preview of Description */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 mt-2">
              <span className="text-[10.5px] font-mono text-slate-500 font-bold uppercase tracking-wider block mb-1">
                Xem trước Đoạn văn mô tả:
              </span>
              <div 
                className="font-body text-sm text-slate-600 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: description || '<span class="text-slate-400 italic text-sm">Chưa nhập đoạn văn mô tả...</span>' }}
              />
            </div>
          </div>

          {/* Cấu hình Nút CTA & Form Popup */}
          <CtaFormConfigEditor
            label="Nút CTA Section 4 (Bằng chứng khoa học)"
            ctaText={ctaText}
            onChangeCtaText={setCtaText}
            formTitle={formTitle || ''}
            onChangeFormTitle={(val) => setFormTitle && setFormTitle(val)}
            formDesc={formDesc || ''}
            onChangeFormDesc={(val) => setFormDesc && setFormDesc(val)}
            formExtraHtml={formExtraHtml || ''}
            onChangeFormExtraHtml={(val) => setFormExtraHtml && setFormExtraHtml(val)}
            redirectThanks={redirectThanks || false}
            onChangeRedirectThanks={(val) => setRedirectThanks && setRedirectThanks(val)}
            targetUrl={targetUrl || ''}
            onChangeTargetUrl={(val) => setTargetUrl && setTargetUrl(val)}
            resourceTitle={resourceTitle || ''}
            onChangeResourceTitle={(val) => setResourceTitle && setResourceTitle(val)}
          />
        </div>
      </div>

      {/* USP 1: Lực dán ~50 MPa */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-2 pb-3 mb-4 border-b border-slate-100">
          <span className="w-7 h-7 rounded-full bg-slate-900 text-white font-bold text-xs flex items-center justify-center">
            1
          </span>
          <h3 className="font-heading font-bold text-base text-slate-900">
            USP 1: Lực dán 50 MPa qua 5.000 chu kỳ sốc nhiệt (Dental Advisor)
          </h3>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Tiêu đề USP 1
            </label>
            <input
              type="text"
              value={usp1.title}
              onChange={(e) => setUsp1({ ...usp1, title: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-bold outline-none"
            />
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="w-24 h-24 bg-white rounded-lg border border-slate-200 p-1 shrink-0 overflow-hidden">
              {usp1.image ? (
                <img src={usp1.image} alt="Chart" className="w-full h-full object-contain" />
              ) : null}
            </div>
            <div className="flex-1 w-full space-y-2">
              <input
                type="text"
                value={usp1.image}
                onChange={(e) => setUsp1({ ...usp1, image: e.target.value })}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-mono outline-none"
              />
              <label className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold cursor-pointer shadow-sm">
                <Upload className="w-3.5 h-3.5 text-[#00ADEF]" />
                <span>Upload biểu đồ lực dán</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) onUploadImage(f, 'usp1', (url) => setUsp1({ ...usp1, image: url }));
                  }}
                />
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Mô tả báo cáo khoa học (Hỗ trợ HTML)
            </label>
            <textarea
              rows={3}
              value={usp1.description}
              onChange={(e) => setUsp1({ ...usp1, description: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-700 outline-none font-mono"
            />
            {/* Live Preview of USP 1 Description */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 mt-2">
              <span className="text-[10.5px] font-mono text-slate-500 font-bold uppercase tracking-wider block mb-1">
                Xem trước Mô tả USP 1:
              </span>
              <div 
                className="font-body text-xs sm:text-sm text-slate-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: usp1.description || '<span class="text-slate-400 italic text-xs">Chưa nhập mô tả...</span>' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* USP 2: Video One-Sweep & Tack cure */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-2 pb-3 mb-4 border-b border-slate-100">
          <span className="w-7 h-7 rounded-full bg-slate-900 text-white font-bold text-xs flex items-center justify-center">
            2
          </span>
          <h3 className="font-heading font-bold text-base text-slate-900">
            USP 2: Video Youtube Tack-Cure & Dọn xi măng One-Sweep
          </h3>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Tiêu đề USP 2
            </label>
            <input
              type="text"
              value={usp2.title}
              onChange={(e) => setUsp2({ ...usp2, title: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-bold outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                YouTube Video ID (Tự động phát loop không tiếng)
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={usp2.youtubeId}
                  onChange={(e) => setUsp2({ ...usp2, youtubeId: e.target.value })}
                  className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-mono outline-none"
                  placeholder="K85voUZxMV8"
                />
                <a
                  href={`https://www.youtube.com/watch?v=${usp2.youtubeId}`}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 text-xs font-bold flex items-center gap-1"
                >
                  <Video className="w-4 h-4" /> Xem
                </a>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Ảnh feedback thực tế dưới video
              </label>
              <input
                type="text"
                value={usp2.feedbackImage}
                onChange={(e) => setUsp2({ ...usp2, feedbackImage: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-mono outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Mô tả kỹ thuật Tack-cure (Hỗ trợ HTML)
            </label>
            <textarea
              rows={3}
              value={usp2.description}
              onChange={(e) => setUsp2({ ...usp2, description: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-700 outline-none font-mono"
            />
            {/* Live Preview of USP 2 Description */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 mt-2">
              <span className="text-[10.5px] font-mono text-slate-500 font-bold uppercase tracking-wider block mb-1">
                Xem trước Mô tả USP 2:
              </span>
              <div 
                className="font-body text-xs sm:text-sm text-slate-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: usp2.description || '<span class="text-slate-400 italic text-xs">Chưa nhập mô tả...</span>' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* USP 3: S-PRG Bioactive Shield */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-2 pb-3 mb-4 border-b border-slate-100">
          <span className="w-7 h-7 rounded-full bg-slate-900 text-white font-bold text-xs flex items-center justify-center">
            3
          </span>
          <h3 className="font-heading font-bold text-base text-slate-900">
            USP 3: Lá chắn sinh học S-PRG 6 loại ion
          </h3>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Tiêu đề USP 3
            </label>
            <input
              type="text"
              value={usp3.title}
              onChange={(e) => setUsp3({ ...usp3, title: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-bold outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Mô tả cơ chế "bình ắc quy sinh học" (Hỗ trợ HTML)
            </label>
            <textarea
              rows={3}
              value={usp3.description}
              onChange={(e) => setUsp3({ ...usp3, description: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-700 outline-none font-mono"
            />
            {/* Live Preview of USP 3 Description */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 mt-2">
              <span className="text-[10.5px] font-mono text-slate-500 font-bold uppercase tracking-wider block mb-1">
                Xem trước Mô tả USP 3:
              </span>
              <div 
                className="font-body text-xs sm:text-sm text-slate-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: usp3.description || '<span class="text-slate-400 italic text-xs">Chưa nhập mô tả...</span>' }}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Ảnh minh họa hạt S-PRG triệt tiêu ê buốt
            </label>
            <input
              type="text"
              value={usp3.image}
              onChange={(e) => setUsp3({ ...usp3, image: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-mono outline-none"
            />
          </div>
        </div>
      </div>

      {/* USP 4: ROI & Automix comparison */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-2 pb-3 mb-4 border-b border-slate-100">
          <span className="w-7 h-7 rounded-full bg-slate-900 text-white font-bold text-xs flex items-center justify-center">
            4
          </span>
          <h3 className="font-heading font-bold text-base text-slate-900">
            USP 4: Tối ưu ROI – "Tuyên chiến" với lãng phí vòi Automix
          </h3>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Tiêu đề chung
            </label>
            <input
              type="text"
              value={usp4.title}
              onChange={(e) => setUsp4({ ...usp4, title: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-bold outline-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {/* Cột Trái: Lãng phí vòi Automix */}
            <div className="p-4 rounded-xl bg-red-50/50 border border-red-200 space-y-3">
              <span className="text-xs font-bold text-red-600 uppercase">Khối 1: Vấn đề Automix</span>
              <input
                type="text"
                value={usp4.problemTitle}
                onChange={(e) => setUsp4({ ...usp4, problemTitle: e.target.value })}
                className="w-full px-3 py-1.5 rounded-lg border border-red-200 text-xs font-bold outline-none"
              />
              <textarea
                rows={3}
                value={usp4.problemDescription}
                onChange={(e) => setUsp4({ ...usp4, problemDescription: e.target.value })}
                className="w-full px-3 py-1.5 rounded-lg border border-red-200 text-xs text-slate-700 outline-none font-mono"
              />
              {/* Live Preview of Problem Description */}
              <div className="p-2.5 rounded-lg bg-white border border-red-100 text-xs text-slate-700 leading-relaxed">
                <span className="text-[10px] font-mono text-slate-400 font-bold uppercase block mb-0.5">Xem trước mô tả Vấn đề:</span>
                <div dangerouslySetInnerHTML={{ __html: usp4.problemDescription || '<span class="text-slate-400 italic">Chưa nhập mô tả...</span>' }} />
              </div>
              <div className="p-3 rounded-lg bg-white border border-red-200 flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                <div className="w-20 h-20 bg-slate-50 rounded-lg border border-red-100 p-1 shrink-0 overflow-hidden flex items-center justify-center">
                  {usp4.problemImage ? (
                    <img src={usp4.problemImage} alt="Vấn đề Automix" className="w-full h-full object-contain" />
                  ) : (
                    <span className="text-[10px] text-slate-400 text-center">Chưa có ảnh</span>
                  )}
                </div>
                <div className="flex-1 w-full space-y-2">
                  <label className="block text-[10px] font-bold text-red-600 uppercase tracking-wider">
                    Ảnh minh họa vấn đề Automix
                  </label>
                  <input
                    type="text"
                    value={usp4.problemImage}
                    onChange={(e) => setUsp4({ ...usp4, problemImage: e.target.value })}
                    placeholder="/images/voi-tron-automix-lang-phi-vat-lieu.webp"
                    className="w-full px-3 py-1.5 rounded-lg border border-red-200 text-xs font-mono outline-none"
                  />
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50 border border-red-200 hover:bg-red-100 text-red-700 text-xs font-bold cursor-pointer shadow-sm transition-colors">
                    <Upload className="w-3.5 h-3.5 text-red-600" />
                    <span>
                      {isUploadingImage && uploadingTarget === 'usp4-problem'
                        ? 'Đang tải ảnh...'
                        : 'Upload ảnh minh họa'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      disabled={isUploadingImage}
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) onUploadImage(f, 'usp4-problem', (url) => setUsp4({ ...usp4, problemImage: url }));
                      }}
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* Cột Phải: Giải pháp BeautiLink SA */}
            <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-200 space-y-3">
              <span className="text-xs font-bold text-[#00ADEF] uppercase">Khối 2: Giải pháp BeautiLink SA</span>
              <input
                type="text"
                value={usp4.solutionTitle}
                onChange={(e) => setUsp4({ ...usp4, solutionTitle: e.target.value })}
                className="w-full px-3 py-1.5 rounded-lg border border-blue-200 text-xs font-bold outline-none"
              />
              <textarea
                rows={3}
                value={usp4.solutionDescription}
                onChange={(e) => setUsp4({ ...usp4, solutionDescription: e.target.value })}
                className="w-full px-3 py-1.5 rounded-lg border border-blue-200 text-xs text-slate-700 outline-none font-mono"
              />
              {/* Live Preview of Solution Description */}
              <div className="p-2.5 rounded-lg bg-white border border-blue-100 text-xs text-slate-700 leading-relaxed">
                <span className="text-[10px] font-mono text-slate-400 font-bold uppercase block mb-0.5">Xem trước mô tả Giải pháp:</span>
                <div dangerouslySetInnerHTML={{ __html: usp4.solutionDescription || '<span class="text-slate-400 italic">Chưa nhập mô tả...</span>' }} />
              </div>
              <div className="p-3 rounded-lg bg-white border border-blue-200 flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                <div className="w-20 h-20 bg-slate-50 rounded-lg border border-blue-100 p-1 shrink-0 overflow-hidden flex items-center justify-center">
                  {usp4.solutionImage ? (
                    <img src={usp4.solutionImage} alt="Giải pháp BeautiLink SA" className="w-full h-full object-contain" />
                  ) : (
                    <span className="text-[10px] text-slate-400 text-center">Chưa có ảnh</span>
                  )}
                </div>
                <div className="flex-1 w-full space-y-2">
                  <label className="block text-[10px] font-bold text-[#00ADEF] uppercase tracking-wider">
                    Ảnh minh họa giải pháp BeautiLink SA
                  </label>
                  <input
                    type="text"
                    value={usp4.solutionImage}
                    onChange={(e) => setUsp4({ ...usp4, solutionImage: e.target.value })}
                    placeholder="/images/tiet-kiem-800tr-voi-beautilink-SA.webp"
                    className="w-full px-3 py-1.5 rounded-lg border border-blue-200 text-xs font-mono outline-none"
                  />
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 border border-blue-200 hover:bg-blue-100 text-sky-700 text-xs font-bold cursor-pointer shadow-sm transition-colors">
                    <Upload className="w-3.5 h-3.5 text-[#00ADEF]" />
                    <span>
                      {isUploadingImage && uploadingTarget === 'usp4-solution'
                        ? 'Đang tải ảnh...'
                        : 'Upload ảnh minh họa'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      disabled={isUploadingImage}
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) onUploadImage(f, 'usp4-solution', (url) => setUsp4({ ...usp4, solutionImage: url }));
                      }}
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

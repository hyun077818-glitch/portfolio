import { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';

function createEmptyProject() {
  return {
    id: `proj-${Date.now()}`,
    featured: true,
    filterTypes: [],
    period: '',
    category: '',
    exhibitionBadge: '',
    title: '',
    tagline: '',
    team: '',
    role: '',
    liveUrl: '',
    metrics: [
      { label: '', value: '' },
      { label: '', value: '' },
    ],
    techStack: [],
    overview: '',
    contributions: [''],
    takeaway: '',
  };
}

export default function ProjectEditorModal({
  initialProject,
  isNew,
  lang,
  onSave,
  onClose,
}) {
  const isKo = lang === 'ko';
  const [form, setForm] = useState(() =>
    initialProject
      ? JSON.parse(JSON.stringify(initialProject))
      : createEmptyProject()
  );
  const [newTech, setNewTech] = useState('');
  const [syncOtherLang, setSyncOtherLang] = useState(isNew);

  const toggleFilterType = (type) => {
    setForm((prev) => {
      const curr = prev.filterTypes || [];
      const exists = curr.includes(type);
      return {
        ...prev,
        filterTypes: exists ? curr.filter((t) => t !== type) : [...curr, type],
      };
    });
  };

  const handleMetricChange = (idx, key, val) => {
    setForm((prev) => {
      const next = [...(prev.metrics || [])];
      next[idx] = { ...next[idx], [key]: val };
      return { ...prev, metrics: next };
    });
  };

  const addMetric = () => {
    setForm((prev) => ({
      ...prev,
      metrics: [...(prev.metrics || []), { label: '', value: '' }],
    }));
  };

  const removeMetric = (idx) => {
    setForm((prev) => ({
      ...prev,
      metrics: (prev.metrics || []).filter((_, i) => i !== idx),
    }));
  };

  const addTech = () => {
    const t = newTech.trim();
    if (!t) return;
    setForm((prev) => ({
      ...prev,
      techStack: [...(prev.techStack || []), t],
    }));
    setNewTech('');
  };

  const removeTech = (idx) => {
    setForm((prev) => ({
      ...prev,
      techStack: (prev.techStack || []).filter((_, i) => i !== idx),
    }));
  };

  const handleContributionChange = (idx, val) => {
    setForm((prev) => {
      const next = [...(prev.contributions || [])];
      next[idx] = val;
      return { ...prev, contributions: next };
    });
  };

  const addContribution = () => {
    setForm((prev) => ({
      ...prev,
      contributions: [...(prev.contributions || []), ''],
    }));
  };

  const removeContribution = (idx) => {
    setForm((prev) => ({
      ...prev,
      contributions: (prev.contributions || []).filter((_, i) => i !== idx),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const cleaned = {
      ...form,
      title: form.title.trim(),
      metrics: (form.metrics || []).filter((m) => m.label.trim() || m.value.trim()),
      contributions: (form.contributions || []).filter((c) => c.trim()),
    };
    onSave(cleaned, syncOtherLang);
  };

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Project Editor"
    >
      <form
        className="project-modal editor-modal"
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
      >
        <div className="modal-header">
          <div>
            <span className="project-category">
              {isNew
                ? isKo
                  ? 'NEW PROJECT'
                  : 'NEW PROJECT'
                : isKo
                  ? 'EDIT PROJECT'
                  : 'EDIT PROJECT'}
            </span>
            <h3 className="modal-title">
              {isNew
                ? isKo
                  ? '새 프로젝트 등록'
                  : 'Add New Project'
                : isKo
                  ? '프로젝트 수정'
                  : 'Edit Project'}
            </h3>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body editor-form-body">
          <div className="editor-grid-2">
            <label className="editor-field">
              <span>{isKo ? '프로젝트 제목 *' : 'Project Title *'}</span>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="예: Autonomous FPV Drone"
              />
            </label>

            <label className="editor-field">
              <span>{isKo ? '진행 기간' : 'Period'}</span>
              <input
                type="text"
                value={form.period}
                onChange={(e) => setForm({ ...form, period: e.target.value })}
                placeholder="예: 2027.03 – 2027.06"
              />
            </label>
          </div>

          <div className="editor-grid-2">
            <label className="editor-field">
              <span>{isKo ? '분야 / 카테고리' : 'Category'}</span>
              <input
                type="text"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                placeholder="예: Embedded & UAV System"
              />
            </label>

            <label className="editor-field">
              <span>{isKo ? '우측 상단 배지 (선택)' : 'Highlight Badge (Optional)'}</span>
              <input
                type="text"
                value={form.exhibitionBadge || ''}
                onChange={(e) => setForm({ ...form, exhibitionBadge: e.target.value })}
                placeholder="예: 캡스톤 전시회 출품작 / 대상 수상"
              />
            </label>
          </div>

          <div className="editor-field">
            <span>{isKo ? '분류 필터 표시 (체크하지 않으면 일반 프로젝트로 전체에만 표시)' : 'Filter Categories'}</span>
            <div className="editor-checkbox-row">
              <label className="editor-check-pill">
                <input
                  type="checkbox"
                  checked={(form.filterTypes || []).includes('exhibited')}
                  onChange={() => toggleFilterType('exhibited')}
                />
                <span>{isKo ? '출품작' : 'Exhibited'}</span>
              </label>
              <label className="editor-check-pill">
                <input
                  type="checkbox"
                  checked={(form.filterTypes || []).includes('awarded')}
                  onChange={() => toggleFilterType('awarded')}
                />
                <span>{isKo ? '수상작' : 'Awards'}</span>
              </label>
            </div>
          </div>

          <label className="editor-field">
            <span>{isKo ? '한 줄 요약 (Tagline)' : 'Tagline'}</span>
            <input
              type="text"
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              placeholder="프로젝트 핵심 한 줄 설명"
            />
          </label>

          <div className="editor-grid-2">
            <label className="editor-field">
              <span>{isKo ? '팀 구성' : 'Team'}</span>
              <input
                type="text"
                value={form.team}
                onChange={(e) => setForm({ ...form, team: e.target.value })}
                placeholder="예: 개인 프로젝트 / 3인 팀 프로젝트"
              />
            </label>

            <label className="editor-field">
              <span>{isKo ? '담당 역할' : 'Role'}</span>
              <input
                type="text"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                placeholder="예: 하드웨어 설계 및 비행 제어 구현"
              />
            </label>
          </div>

          <label className="editor-field">
            <span>{isKo ? '사이트 / 저장소 링크 (선택)' : 'Live / Repo URL (Optional)'}</span>
            <input
              type="url"
              value={form.liveUrl || ''}
              onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
              placeholder="https://..."
            />
          </label>

          {/* 핵심 지표 */}
          <div className="editor-field">
            <div className="editor-label-row">
              <span>{isKo ? '핵심 수치 / 지표 카드' : 'Key Metrics'}</span>
              <button type="button" className="inline-tag-add-btn" onClick={addMetric}>
                <Plus size={12} />
                <span>{isKo ? '지표 추가' : 'Add Metric'}</span>
              </button>
            </div>
            <div className="editor-metrics-list">
              {(form.metrics || []).map((m, idx) => (
                <div key={idx} className="editor-metric-row">
                  <input
                    type="text"
                    value={m.value}
                    onChange={(e) => handleMetricChange(idx, 'value', e.target.value)}
                    placeholder={isKo ? '수치 (예: 98%)' : 'Value'}
                  />
                  <input
                    type="text"
                    value={m.label}
                    onChange={(e) => handleMetricChange(idx, 'label', e.target.value)}
                    placeholder={isKo ? '설명 (예: 제어 정확도)' : 'Label'}
                  />
                  <button
                    type="button"
                    className="editor-row-del-btn"
                    onClick={() => removeMetric(idx)}
                    aria-label="지표 삭제"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* 기술 스택 태그 */}
          <div className="editor-field">
            <span>{isKo ? '사용 기술 스택 태그' : 'Tech Stack Tags'}</span>
            <div className="tag-cluster" style={{ marginBottom: '0.45rem' }}>
              {(form.techStack || []).map((t, idx) => (
                <span key={`${t}-${idx}`} className="tech-chip editable-chip">
                  <span>{t}</span>
                  <button
                    type="button"
                    className="chip-del-btn"
                    onClick={() => removeTech(idx)}
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>
            <div className="editor-inline-add-row">
              <input
                type="text"
                value={newTech}
                onChange={(e) => setNewTech(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addTech();
                  }
                }}
                placeholder={isKo ? '기술명 입력 후 Enter (예: C++, STM32)' : 'Add tech and press Enter'}
              />
              <button type="button" className="btn-secondary editor-sm-btn" onClick={addTech}>
                {isKo ? '추가' : 'Add'}
              </button>
            </div>
          </div>

          {/* 상세 케이스 스터디 내용 */}
          <label className="editor-field">
            <span>{isKo ? '상세 개요 (케이스 스터디 모달 상단)' : 'Detailed Overview'}</span>
            <textarea
              rows={3}
              value={form.overview}
              onChange={(e) => setForm({ ...form, overview: e.target.value })}
              placeholder="프로젝트 배경과 전체 구현 내용"
            />
          </label>

          <div className="editor-field">
            <div className="editor-label-row">
              <span>{isKo ? '주요 역할 및 기여 목록' : 'Key Contributions'}</span>
              <button type="button" className="inline-tag-add-btn" onClick={addContribution}>
                <Plus size={12} />
                <span>{isKo ? '항목 추가' : 'Add Item'}</span>
              </button>
            </div>
            <div className="editor-stack-list">
              {(form.contributions || []).map((c, idx) => (
                <div key={idx} className="editor-metric-row">
                  <input
                    type="text"
                    style={{ flex: 1 }}
                    value={c}
                    onChange={(e) => handleContributionChange(idx, e.target.value)}
                    placeholder={isKo ? `기여 내용 ${idx + 1}` : `Contribution ${idx + 1}`}
                  />
                  <button
                    type="button"
                    className="editor-row-del-btn"
                    onClick={() => removeContribution(idx)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <label className="editor-field">
            <span>{isKo ? '성과 및 배운 점' : 'Impact & Takeaway'}</span>
            <textarea
              rows={2}
              value={form.takeaway}
              onChange={(e) => setForm({ ...form, takeaway: e.target.value })}
              placeholder="프로젝트를 통해 얻은 결과와 인사이트"
            />
          </label>

          {isNew && (
            <label className="editor-check-pill" style={{ alignSelf: 'flex-start' }}>
              <input
                type="checkbox"
                checked={syncOtherLang}
                onChange={(e) => setSyncOtherLang(e.target.checked)}
              />
              <span>
                {isKo
                  ? '영어(EN) 페이지에도 동일한 프로젝트 카드 자동 추가 (나중에 EN에서 번역 가능)'
                  : 'Also add this project card to the Korean (KO) version'}
              </span>
            </label>
          )}
        </div>

        <div className="modal-footer">
          <button type="button" className="btn-secondary" onClick={onClose}>
            {isKo ? '취소' : 'Cancel'}
          </button>
          <button type="submit" className="btn-primary">
            {isNew
              ? isKo
                ? '프로젝트 카드 생성'
                : 'Create Project'
              : isKo
                ? '수정 적용'
                : 'Apply Changes'}
          </button>
        </div>
      </form>
    </div>
  );
}

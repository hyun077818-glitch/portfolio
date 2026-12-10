import { useEffect, useRef, useState } from 'react';
import { Check, Plus, X } from 'lucide-react';

/**
 * EditableText
 * - Public 모드(isEditing=false)에서는 순수 텍스트 태그 그대로 렌더링
 * - Private 편집 모드(isEditing=true)에서는 클릭 시 네이티브 input/textarea로 전환되어
 *   한글 자모 조합(IME) 깨짐 없이 그 자리에서 즉시 텍스트 수정 가능
 */
export default function EditableText({
  isEditing,
  value,
  onChange,
  tag: Tag = 'span',
  className = '',
  multiline = false,
  placeholder = '내용 입력...',
}) {
  const [active, setActive] = useState(false);
  const [draft, setDraft] = useState(value ?? '');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!active) {
      setDraft(value ?? '');
    }
  }, [value, active]);

  useEffect(() => {
    if (active && inputRef.current) {
      inputRef.current.focus();
      if (multiline) {
        inputRef.current.style.height = 'auto';
        inputRef.current.style.height = `${inputRef.current.scrollHeight}px`;
      }
    }
  }, [active, multiline]);

  if (!isEditing) {
    return <Tag className={className}>{value}</Tag>;
  }

  const commit = () => {
    setActive(false);
    if (draft !== value) {
      onChange(draft);
    }
  };

  const cancel = () => {
    setDraft(value ?? '');
    setActive(false);
  };

  if (active) {
    if (multiline) {
      return (
        <textarea
          ref={inputRef}
          className={`inline-edit-input inline-edit-textarea ${className}`}
          value={draft}
          placeholder={placeholder}
          rows={2}
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => {
            setDraft(e.target.value);
            e.target.style.height = 'auto';
            e.target.style.height = `${e.target.scrollHeight}px`;
          }}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              e.preventDefault();
              cancel();
            } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
              e.preventDefault();
              commit();
            }
          }}
        />
      );
    }

    return (
      <input
        ref={inputRef}
        type="text"
        className={`inline-edit-input ${className}`}
        value={draft}
        placeholder={placeholder}
        onClick={(e) => e.stopPropagation()}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            commit();
          } else if (e.key === 'Escape') {
            e.preventDefault();
            cancel();
          }
        }}
      />
    );
  }

  return (
    <Tag
      className={`${className} editable-target`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setActive(true);
      }}
      title="클릭하여 텍스트 수정"
    >
      {value ? value : <span className="editable-placeholder">{placeholder}</span>}
    </Tag>
  );
}

/**
 * InlineTagAdder
 * 취미, 기술 태그, 과목 태그 등에 + 버튼으로 즉시 새 태그를 입력·추가하는 인라인 컨트롤
 */
export function InlineTagAdder({
  isEditing,
  onAdd,
  buttonLabel = '추가',
  placeholder = '새 항목 입력...',
}) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]);

  if (!isEditing) return null;

  const submit = () => {
    const trimmed = text.trim();
    if (trimmed) {
      onAdd(trimmed);
      setText('');
    }
    setOpen(false);
  };

  if (!open) {
    return (
      <button
        type="button"
        className="inline-tag-add-btn"
        onClick={(e) => {
          e.stopPropagation();
          setOpen(true);
        }}
      >
        <Plus size={13} />
        <span>{buttonLabel}</span>
      </button>
    );
  }

  return (
    <span className="inline-tag-adder-form" onClick={(e) => e.stopPropagation()}>
      <input
        ref={inputRef}
        type="text"
        value={text}
        placeholder={placeholder}
        className="inline-tag-adder-input"
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            submit();
          } else if (e.key === 'Escape') {
            e.preventDefault();
            setText('');
            setOpen(false);
          }
        }}
      />
      <button
        type="button"
        className="inline-tag-icon-btn confirm"
        onClick={submit}
        aria-label="추가 확인"
      >
        <Check size={13} />
      </button>
      <button
        type="button"
        className="inline-tag-icon-btn"
        onClick={() => {
          setText('');
          setOpen(false);
        }}
        aria-label="취소"
      >
        <X size={13} />
      </button>
    </span>
  );
}

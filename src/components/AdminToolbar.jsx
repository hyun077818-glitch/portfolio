import { Eye, Loader2, Lock, LogIn, LogOut, Pencil, RotateCcw, Save, ShieldAlert, X } from 'lucide-react';

export default function AdminToolbar({
  visible,
  user,
  isOwner,
  isEditing,
  onToggleEditing,
  hasChanges,
  saving,
  authError,
  onLogin,
  onLogout,
  onSave,
  onResetDraft,
  onExitPrivateView,
  lang,
}) {
  if (!visible) return null;

  const isKo = lang === 'ko';

  return (
    <div className="admin-toolbar-wrap" role="region" aria-label="Private Admin Controls">
      <div className="container admin-toolbar-inner">
        {!user || !isOwner ? (
          <>
            <div className="admin-toolbar-left">
              <span className="admin-status-pill locked">
                <Lock size={13} />
                <span>PRIVATE</span>
              </span>
              <span className="admin-toolbar-msg">
                {authError ? (
                  <span className="admin-error-inline">
                    <ShieldAlert size={14} />
                    <span>
                      {authError === 'unauthorized'
                        ? isKo
                          ? '허용되지 않은 계정입니다. 관리 계정으로만 편집할 수 있습니다.'
                          : 'This account is not allowed. Only the admin account can edit.'
                        : authError}
                    </span>
                  </span>
                ) : isKo ? (
                  '관리 계정으로 로그인하면 화면에서 바로 수정할 수 있습니다.'
                ) : (
                  'Sign in with the admin account to edit inline.'
                )}
              </span>
            </div>

            <div className="admin-toolbar-actions">
              <button type="button" className="admin-btn admin-btn-primary" onClick={onLogin}>
                <LogIn size={14} />
                <span>{isKo ? 'Google 계정으로 로그인' : 'Sign in with Google'}</span>
              </button>
              <button
                type="button"
                className="admin-btn admin-btn-ghost"
                onClick={onExitPrivateView}
                title={isKo ? 'Public 화면으로 돌아가기' : 'Return to Public view'}
              >
                <X size={15} />
                <span>{isKo ? '닫기' : 'Close'}</span>
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="admin-toolbar-left">
              <span className={`admin-status-pill ${isEditing ? 'editing' : 'preview'}`}>
                {isEditing ? <Pencil size={12} /> : <Eye size={12} />}
                <span>{isEditing ? 'PRIVATE 편집 중' : 'PUBLIC 미리보기'}</span>
              </span>
              <span className="admin-toolbar-msg">
                {isEditing
                  ? isKo
                    ? '텍스트를 클릭해 바로 고치거나 + / × 버튼으로 항목을 편집한 뒤 저장하세요.'
                    : 'Click any text or + / × control to edit, then save to publish live.'
                  : isKo
                    ? '일반 방문자에게 보이는 Public 화면 미리보기 상태입니다.'
                    : 'Previewing exact Public visitor view.'}
              </span>
            </div>

            <div className="admin-toolbar-actions">
              <button
                type="button"
                className="admin-btn admin-btn-outline"
                onClick={onToggleEditing}
              >
                {isEditing ? <Eye size={14} /> : <Pencil size={14} />}
                <span>
                  {isEditing
                    ? isKo
                      ? '미리보기'
                      : 'Preview'
                    : isKo
                      ? '편집 켜기'
                      : 'Edit Mode'}
                </span>
              </button>

              {hasChanges && (
                <button
                  type="button"
                  className="admin-btn admin-btn-ghost"
                  onClick={onResetDraft}
                  disabled={saving}
                >
                  <RotateCcw size={14} />
                  <span>{isKo ? '되돌리기' : 'Revert'}</span>
                </button>
              )}

              <button
                type="button"
                className={`admin-btn admin-btn-save ${hasChanges ? 'pulse' : ''}`}
                onClick={onSave}
                disabled={saving || !hasChanges}
              >
                {saving ? <Loader2 size={14} className="spin-icon" /> : <Save size={14} />}
                <span>
                  {saving
                    ? isKo
                      ? '저장 중...'
                      : 'Saving...'
                    : hasChanges
                      ? isKo
                        ? 'Public에 바로 저장'
                        : 'Publish to Public'
                      : isKo
                        ? '저장 완료됨'
                        : 'Saved'}
                </span>
              </button>

              <button
                type="button"
                className="admin-btn admin-btn-ghost"
                onClick={onLogout}
                title={`${user.email} 로그아웃`}
              >
                <LogOut size={14} />
                <span>{isKo ? '로그아웃' : 'Sign out'}</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

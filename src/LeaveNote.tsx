import { useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import "./LeaveNote.css";

const LIMIT = 1000;
const draftKey = (id: string | null) => `ng-note-2026:${id ?? "overall"}`;
const readDraft = (key: string) => {
  try { return (localStorage.getItem(key) ?? "").slice(0, LIMIT); }
  catch { return ""; }
};
const saveDraft = (key: string, value: string) => {
  try {
    if (value) localStorage.setItem(key, value);
    else localStorage.removeItem(key);
  } catch { /* Drafts still survive closing the sheet in this session. */ }
};

function NoteIcon() {
  return <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.5 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-3.5-.7L4 20.5l1.2-4.2A8.5 8.5 0 1 1 20.5 11.5Z" />
    <path d="M9 10h6m-6 4h4" />
  </svg>;
}

export function NoteTrigger({ variant, onClick }: { variant: "floating" | "detail" | "final"; onClick: () => void }) {
  return (
    <button type="button" className={`ng-note-trigger ng-note-trigger--${variant}`} onClick={onClick}
      aria-label={variant === "detail" ? "このナンバーの感想を書く" : "公演の感想を書く"}>
      <NoteIcon />
      <span className="ng-note-trigger-label">
        <strong>Leave a Note</strong>
        {variant !== "floating" && <small>{variant === "detail" ? "このナンバーに感想を届ける" : "心に残ったことを、ひとこと。"}</small>}
      </span>
      {variant !== "floating" && <span aria-hidden="true" className="ng-note-arrow">↗</span>}
    </button>
  );
}

type Props = { open: boolean; performanceId: string | null; performanceTitle?: string; onClose: () => void };

export function LeaveNote({ open, performanceId, performanceTitle, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const inFlight = useRef(false);
  const key = draftKey(performanceId);
  const [comment, setComment] = useState(() => readDraft(key));
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!open) {
      if (dialog.open) dialog.close();
      if (!inFlight.current) setStatus("idle");
      return;
    }

    const previous = document.activeElement;
    if (!dialog.open) dialog.showModal();
    closeRef.current?.focus({ preventScroll: true });

    const vv = window.visualViewport;
    const adjust = () => {
      if (!vv) return;
      dialog.style.setProperty("--note-vh", `${vv.height}px`);
      dialog.style.setProperty("--note-keyboard", `${Math.max(0, window.innerHeight - vv.height - vv.offsetTop)}px`);
    };
    adjust();
    vv?.addEventListener("resize", adjust);
    vv?.addEventListener("scroll", adjust);
    return () => {
      vv?.removeEventListener("resize", adjust);
      vv?.removeEventListener("scroll", adjust);
      if (dialog.open) dialog.close();
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true });
    };
  }, [open]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = comment.trim();
    if (!value || value.length > LIMIT || inFlight.current) return;
    inFlight.current = true;
    setStatus("sending");
    try {
      const { submitNote } = await import("./noteFirestore");
      await submitNote(value, performanceId);
      saveDraft(key, "");
      setComment("");
      setStatus("success");
    } catch (error) {
      console.error("Leave a Note 送信エラー:", error);
      setStatus("error");
    } finally {
      inFlight.current = false;
    }
  }

  return createPortal(
    <dialog ref={dialogRef} className="ng-note-dialog" aria-labelledby="ng-note-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const r = event.currentTarget.getBoundingClientRect();
        if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) onClose();
      }}>
      <div className="ng-note-inner">
        <div className="ng-note-top">
          <span className="ng-note-lines" aria-hidden="true"><i/><i/></span>
          <button ref={closeRef} type="button" className="ng-note-close" onClick={onClose} aria-label="コメント欄を閉じる">×</button>
        </div>
        {status === "success" ? (
          <div className="ng-note-success" role="status">
            <span className="ng-note-check" aria-hidden="true">✓</span>
            <h2 id="ng-note-title">Thank you.</h2>
            <p>あなたの感想を受け付けました。</p>
            <button type="button" className="ng-note-send" onClick={onClose}>パンフレットに戻る</button>
          </div>
        ) : (
          <form onSubmit={submit} className="ng-note-form">
            <h2 id="ng-note-title">Leave a Note</h2>
            <p className="ng-note-subtitle">心に残ったことを、ひとこと。</p>
            <p className="ng-note-context">{performanceTitle ? `${performanceId} / ${performanceTitle}` : "公演への感想 (何度でも送信可能です)"}</p>
            <textarea aria-label="感想" placeholder="心に残ったシーン、好きだったナンバーなど…" value={comment} rows={4}
              maxLength={LIMIT} disabled={status === "sending"}
              onChange={(e) => { setComment(e.target.value); saveDraft(key, e.target.value); if (status === "error") setStatus("idle"); }} />
            <div className="ng-note-send-row">
              <span className="ng-note-hint">匿名で運営に届きます</span>
              <button type="submit" className="ng-note-send" disabled={!comment.trim() || status === "sending"}>
                {status === "sending" ? "送信中…" : <>届ける <span aria-hidden="true">↗</span></>}
              </button>
            </div>
            {status === "error" && <p role="alert" className="ng-note-error">送信できませんでした。入力内容は残っています。通信環境を確認して、もう一度お試しください。</p>}
          </form>
        )}
      </div>
    </dialog>, document.body
  );
}

'use strict';
// E-office, page world: the eye on a sent request opens the portal's view dialog, which shows the letter itself
// (fileContent) only when formType is 1, and otherwise the student's comment. Requests sent from a template come back
// with formType 0 and no comment, so the dialog opened empty. Such an answer is marked as a composed letter, so the
// portal renders fileContent with its own sanitiser. Same JSON.parse hook as program-parts.js.
(() => {
  if (window.__altexJournalView) return;
  window.__altexJournalView = true;
  const parse = JSON.parse;
  const blank = (v) => v == null || v === '' || v === 'null';
  JSON.parse = function (text, reviver) {
    const o = parse.call(this, text, reviver);
    try {
      const d = o && o.data;
      if (d && typeof d.fileContent === 'string' && d.fileContent.trim() && 'chancelleryNumber' in d && 'formType' in d
        && Number(d.formType) !== 1 && blank(d.comment) && !(d.template && Number(d.template.virtualTemplate) === 1)) d.formType = 1;
    } catch { /* never break the portal's own parsing */ }
    return o;
  };
})();

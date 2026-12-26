'use strict';
// Survey matrices: copy each column heading onto its cells, so phones (poll.css) can label the stacked fields.
const enhancePoll = () => {
  for (const table of document.querySelectorAll('app-poll-response-form table')) {
    const heads = [...table.querySelectorAll('thead th')].map(th => th.textContent.trim());
    for (const td of table.querySelectorAll('tbody td')) {
      const head = heads[td.cellIndex];
      if (head && td.dataset.sxCol !== head) td.dataset.sxCol = head;
    }
  }
};

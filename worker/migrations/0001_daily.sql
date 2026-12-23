-- Daily totals of what visitors did to get in touch (worker/src/event/handler.ts). One row per combination and day, only
-- ever counted up: no visitor, no time of day, no text. WITHOUT ROWID: the key is the table, so one count is one row
-- written (Workers Free: 100,000 a day for the whole account).
CREATE TABLE daily (
  day       TEXT    NOT NULL, -- UTC, YYYY-MM-DD
  event     TEXT    NOT NULL, -- src/event/names.ts EVENT_NAMES
  page      TEXT    NOT NULL, -- English path of a page of the site, or "other"
  placement TEXT    NOT NULL, -- PLACEMENTS
  language  TEXT    NOT NULL, -- "en" | "ar"
  source    TEXT    NOT NULL, -- SOURCES
  count     INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, event, page, placement, language, source)
) WITHOUT ROWID;
